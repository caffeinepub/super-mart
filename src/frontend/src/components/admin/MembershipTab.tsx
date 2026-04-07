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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Award, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { MembershipContent } from "../../backend.d";
import {
  useCreateMembershipContent,
  useDeleteMembershipContent,
  useGetAllMembershipContents,
  useUpdateMembershipContent,
} from "../../hooks/useQueries";

type MembershipForm = Omit<MembershipContent, "id">;
const EMPTY_FORM: MembershipForm = { title: "", description: "" };

function MembershipFormFields({
  form,
  onChange,
}: { form: MembershipForm; onChange: (f: MembershipForm) => void }) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="mtitle">Title</Label>
        <Input
          id="mtitle"
          data-ocid="membership.title.input"
          value={form.title}
          onChange={(e) => onChange({ ...form, title: e.target.value })}
          placeholder="e.g. Earn Points on Every Purchase"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="mdesc">Description</Label>
        <Textarea
          id="mdesc"
          data-ocid="membership.description.textarea"
          value={form.description}
          onChange={(e) => onChange({ ...form, description: e.target.value })}
          placeholder="Describe the membership benefit in detail..."
          rows={4}
        />
      </div>
    </div>
  );
}

export default function MembershipTab() {
  const { data: contents, isLoading } = useGetAllMembershipContents();
  const createMutation = useCreateMembershipContent();
  const updateMutation = useUpdateMembershipContent();
  const deleteMutation = useDeleteMembershipContent();

  const [addOpen, setAddOpen] = useState(false);
  const [editItem, setEditItem] = useState<MembershipContent | null>(null);
  const [form, setForm] = useState<MembershipForm>(EMPTY_FORM);

  const handleAdd = async () => {
    if (!form.title) {
      toast.error("Title is required");
      return;
    }
    try {
      await createMutation.mutateAsync({ ...form, id: crypto.randomUUID() });
      toast.success("Membership benefit added");
      setAddOpen(false);
      setForm(EMPTY_FORM);
    } catch {
      toast.error("Failed to add membership benefit");
    }
  };

  const handleEdit = async () => {
    if (!editItem || !form.title) {
      toast.error("Title is required");
      return;
    }
    try {
      await updateMutation.mutateAsync({ ...form, id: editItem.id });
      toast.success("Membership benefit updated");
      setEditItem(null);
    } catch {
      toast.error("Failed to update benefit");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Membership benefit deleted");
    } catch {
      toast.error("Failed to delete benefit");
    }
  };

  const openEdit = (m: MembershipContent) => {
    setEditItem(m);
    setForm({ title: m.title, description: m.description });
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-sm-green-800">
          Membership Benefits
        </h3>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button
              data-ocid="admin.membership.add_button"
              size="sm"
              className="bg-sm-green-600 hover:bg-sm-green-700 text-white gap-1.5"
            >
              <Plus className="h-4 w-4" />
              Add Benefit
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">
                Add Membership Benefit
              </DialogTitle>
            </DialogHeader>
            <MembershipFormFields form={form} onChange={setForm} />
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button
                data-ocid="admin.membership.save_button"
                onClick={handleAdd}
                disabled={isSaving}
                className="bg-sm-green-600 hover:bg-sm-green-700 text-white"
              >
                {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {isSaving ? "Saving..." : "Add Benefit"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div data-ocid="membership.loading_state" className="space-y-2">
          {Array.from({ length: 4 }, (_, i) => i).map((i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : !contents || contents.length === 0 ? (
        <div
          data-ocid="membership.empty_state"
          className="flex flex-col items-center justify-center py-16 text-sm-green-400"
        >
          <Award className="h-12 w-12 mb-3 opacity-50" />
          <p className="font-medium text-sm-green-600">
            No membership benefits yet
          </p>
          <p className="text-sm mt-1">
            Click "Add Benefit" to create your first benefit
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
                <TableHead className="text-right font-semibold text-sm-green-700">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contents.map((m, idx) => (
                <TableRow key={m.id} className="hover:bg-sm-green-50/50">
                  <TableCell className="font-medium text-sm-green-800 max-w-[200px]">
                    <span className="line-clamp-1">{m.title}</span>
                  </TableCell>
                  <TableCell className="text-sm-green-600 max-w-[320px]">
                    <span className="line-clamp-1 text-sm">
                      {m.description}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        data-ocid={`admin.membership.edit_button.${idx + 1}`}
                        size="icon"
                        variant="ghost"
                        onClick={() => openEdit(m)}
                        className="h-8 w-8 text-sm-green-600 hover:text-sm-green-800 hover:bg-sm-green-100"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        data-ocid={`admin.membership.delete_button.${idx + 1}`}
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDelete(m.id)}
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
        open={!!editItem}
        onOpenChange={(open) => !open && setEditItem(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">
              Edit Membership Benefit
            </DialogTitle>
          </DialogHeader>
          <MembershipFormFields form={form} onChange={setForm} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditItem(null)}>
              Cancel
            </Button>
            <Button
              data-ocid="admin.membership.save_button"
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
