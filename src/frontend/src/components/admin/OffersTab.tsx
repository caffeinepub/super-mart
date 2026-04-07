import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Tag, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Offer } from "../../backend.d";
import {
  useCreateOffer,
  useDeleteOffer,
  useGetAllOffers,
  useUpdateOffer,
} from "../../hooks/useQueries";

type OfferForm = Omit<Offer, "id">;
const EMPTY_FORM: OfferForm = { title: "", description: "", active: true };

function OfferFormFields({
  form,
  onChange,
}: { form: OfferForm; onChange: (f: OfferForm) => void }) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="otitle">Offer Title</Label>
        <Input
          id="otitle"
          data-ocid="offer.title.input"
          value={form.title}
          onChange={(e) => onChange({ ...form, title: e.target.value })}
          placeholder="e.g. Buy 1 Get 1 on Snacks"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="odesc">Description</Label>
        <Textarea
          id="odesc"
          data-ocid="offer.description.textarea"
          value={form.description}
          onChange={(e) => onChange({ ...form, description: e.target.value })}
          placeholder="Describe the offer details..."
          rows={3}
        />
      </div>
      <div className="flex items-center gap-3">
        <Switch
          id="oactive"
          data-ocid="offer.active.switch"
          checked={form.active}
          onCheckedChange={(v) => onChange({ ...form, active: v })}
        />
        <Label htmlFor="oactive">Active</Label>
      </div>
    </div>
  );
}

export default function OffersTab() {
  const { data: offers, isLoading } = useGetAllOffers();
  const createMutation = useCreateOffer();
  const updateMutation = useUpdateOffer();
  const deleteMutation = useDeleteOffer();

  const [addOpen, setAddOpen] = useState(false);
  const [editOffer, setEditOffer] = useState<Offer | null>(null);
  const [form, setForm] = useState<OfferForm>(EMPTY_FORM);

  const handleAdd = async () => {
    if (!form.title) {
      toast.error("Title is required");
      return;
    }
    try {
      await createMutation.mutateAsync({ ...form, id: crypto.randomUUID() });
      toast.success("Offer created successfully");
      setAddOpen(false);
      setForm(EMPTY_FORM);
    } catch {
      toast.error("Failed to create offer");
    }
  };

  const handleEdit = async () => {
    if (!editOffer || !form.title) {
      toast.error("Title is required");
      return;
    }
    try {
      await updateMutation.mutateAsync({ ...form, id: editOffer.id });
      toast.success("Offer updated successfully");
      setEditOffer(null);
    } catch {
      toast.error("Failed to update offer");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Offer deleted");
    } catch {
      toast.error("Failed to delete offer");
    }
  };

  const openEdit = (o: Offer) => {
    setEditOffer(o);
    setForm({ title: o.title, description: o.description, active: o.active });
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-sm-green-800">
          Offers
        </h3>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button
              data-ocid="admin.offer.add_button"
              size="sm"
              className="bg-sm-green-600 hover:bg-sm-green-700 text-white gap-1.5"
            >
              <Plus className="h-4 w-4" />
              Add Offer
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">Add New Offer</DialogTitle>
            </DialogHeader>
            <OfferFormFields form={form} onChange={setForm} />
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button
                data-ocid="admin.offer.save_button"
                onClick={handleAdd}
                disabled={isSaving}
                className="bg-sm-green-600 hover:bg-sm-green-700 text-white"
              >
                {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {isSaving ? "Saving..." : "Add Offer"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div data-ocid="offers.loading_state" className="space-y-2">
          {Array.from({ length: 3 }, (_, i) => i).map((i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : !offers || offers.length === 0 ? (
        <div
          data-ocid="offers.empty_state"
          className="flex flex-col items-center justify-center py-16 text-sm-green-400"
        >
          <Tag className="h-12 w-12 mb-3 opacity-50" />
          <p className="font-medium text-sm-green-600">No offers yet</p>
          <p className="text-sm mt-1">
            Click "Add Offer" to create your first offer
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-sm-green-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-sm-green-50">
                <TableHead className="font-semibold text-sm-green-700">
                  Title
                </TableHead>
                <TableHead className="font-semibold text-sm-green-700">
                  Description
                </TableHead>
                <TableHead className="font-semibold text-sm-green-700">
                  Status
                </TableHead>
                <TableHead className="text-right font-semibold text-sm-green-700">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {offers.map((o, idx) => (
                <TableRow key={o.id} className="hover:bg-sm-green-50/50">
                  <TableCell className="font-medium text-sm-green-800 max-w-[180px]">
                    <span className="line-clamp-1">{o.title}</span>
                  </TableCell>
                  <TableCell className="text-sm-green-600 max-w-[260px]">
                    <span className="line-clamp-1 text-sm">
                      {o.description}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={o.active ? "default" : "secondary"}
                      className={
                        o.active
                          ? "bg-sm-green-600 text-white text-xs"
                          : "bg-gray-100 text-gray-600 text-xs"
                      }
                    >
                      {o.active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        data-ocid={`admin.offer.edit_button.${idx + 1}`}
                        size="icon"
                        variant="ghost"
                        onClick={() => openEdit(o)}
                        className="h-8 w-8 text-sm-green-600 hover:text-sm-green-800 hover:bg-sm-green-100"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        data-ocid={`admin.offer.delete_button.${idx + 1}`}
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDelete(o.id)}
                        disabled={deleteMutation.isPending}
                        className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog
        open={!!editOffer}
        onOpenChange={(open) => !open && setEditOffer(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Edit Offer</DialogTitle>
          </DialogHeader>
          <OfferFormFields form={form} onChange={setForm} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOffer(null)}>
              Cancel
            </Button>
            <Button
              data-ocid="admin.offer.save_button"
              onClick={handleEdit}
              disabled={isSaving}
              className="bg-sm-green-600 hover:bg-sm-green-700 text-white"
            >
              {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
