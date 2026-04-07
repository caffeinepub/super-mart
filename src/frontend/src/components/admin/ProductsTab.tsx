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
import { Loader2, PackageX, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../../backend.d";
import {
  useCreateProduct,
  useDeleteProduct,
  useGetAllProducts,
  useUpdateProduct,
} from "../../hooks/useQueries";

type ProductForm = Omit<Product, "id">;

const EMPTY_FORM: ProductForm = {
  name: "",
  category: "",
  price: 0,
  description: "",
  inStock: true,
};

function ProductFormFields({
  form,
  onChange,
}: { form: ProductForm; onChange: (f: ProductForm) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="pname">Product Name</Label>
          <Input
            id="pname"
            data-ocid="product.name.input"
            value={form.name}
            onChange={(e) => onChange({ ...form, name: e.target.value })}
            placeholder="e.g. Fresh Tomatoes"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pcat">Category</Label>
          <Input
            id="pcat"
            data-ocid="product.category.input"
            value={form.category}
            onChange={(e) => onChange({ ...form, category: e.target.value })}
            placeholder="e.g. Vegetables"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="pprice">Price (₹)</Label>
        <Input
          id="pprice"
          data-ocid="product.price.input"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={(e) =>
            onChange({ ...form, price: Number.parseFloat(e.target.value) || 0 })
          }
          placeholder="0.00"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="pdesc">Description</Label>
        <Textarea
          id="pdesc"
          data-ocid="product.description.textarea"
          value={form.description}
          onChange={(e) => onChange({ ...form, description: e.target.value })}
          placeholder="Brief description of the product..."
          rows={3}
        />
      </div>
      <div className="flex items-center gap-3">
        <Switch
          id="pinstock"
          data-ocid="product.instock.switch"
          checked={form.inStock}
          onCheckedChange={(v) => onChange({ ...form, inStock: v })}
        />
        <Label htmlFor="pinstock">In Stock</Label>
      </div>
    </div>
  );
}

export default function ProductsTab() {
  const { data: products, isLoading } = useGetAllProducts();
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();

  const [addOpen, setAddOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductForm>(EMPTY_FORM);

  const handleAdd = async () => {
    if (!form.name || !form.category) {
      toast.error("Name and category are required");
      return;
    }
    try {
      await createMutation.mutateAsync({ ...form, id: crypto.randomUUID() });
      toast.success("Product added successfully");
      setAddOpen(false);
      setForm(EMPTY_FORM);
    } catch {
      toast.error("Failed to add product");
    }
  };

  const handleEdit = async () => {
    if (!editProduct) return;
    if (!form.name || !form.category) {
      toast.error("Name and category are required");
      return;
    }
    try {
      await updateMutation.mutateAsync({ ...form, id: editProduct.id });
      toast.success("Product updated successfully");
      setEditProduct(null);
    } catch {
      toast.error("Failed to update product");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
  };

  const openEdit = (p: Product) => {
    setEditProduct(p);
    setForm({
      name: p.name,
      category: p.category,
      price: p.price,
      description: p.description,
      inStock: p.inStock,
    });
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-sm-green-800">
          Products
        </h3>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button
              data-ocid="admin.product.add_button"
              size="sm"
              className="bg-sm-green-600 hover:bg-sm-green-700 text-white gap-1.5"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">
                Add New Product
              </DialogTitle>
            </DialogHeader>
            <ProductFormFields form={form} onChange={setForm} />
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button
                data-ocid="admin.product.save_button"
                onClick={handleAdd}
                disabled={isSaving}
                className="bg-sm-green-600 hover:bg-sm-green-700 text-white"
              >
                {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {isSaving ? "Saving..." : "Add Product"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div data-ocid="products.loading_state" className="space-y-2">
          {Array.from({ length: 4 }, (_, i) => i).map((i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : !products || products.length === 0 ? (
        <div
          data-ocid="products.empty_state"
          className="flex flex-col items-center justify-center py-16 text-sm-green-400"
        >
          <PackageX className="h-12 w-12 mb-3 opacity-50" />
          <p className="font-medium text-sm-green-600">No products yet</p>
          <p className="text-sm mt-1">Click "Add Product" to get started</p>
        </div>
      ) : (
        <div className="rounded-xl border border-sm-green-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-sm-green-50">
                <TableHead className="font-semibold text-sm-green-700">
                  Name
                </TableHead>
                <TableHead className="font-semibold text-sm-green-700">
                  Category
                </TableHead>
                <TableHead className="font-semibold text-sm-green-700">
                  Price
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
              {products.map((p, idx) => (
                <TableRow key={p.id} className="hover:bg-sm-green-50/50">
                  <TableCell className="font-medium text-sm-green-800">
                    {p.name}
                  </TableCell>
                  <TableCell className="text-sm-green-600">
                    {p.category}
                  </TableCell>
                  <TableCell className="text-sm-green-700 font-medium">
                    ₹{p.price.toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={p.inStock ? "default" : "secondary"}
                      className={
                        p.inStock
                          ? "bg-sm-green-600 text-white text-xs"
                          : "bg-red-100 text-red-700 text-xs"
                      }
                    >
                      {p.inStock ? "In Stock" : "Out of Stock"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        data-ocid={`admin.product.edit_button.${idx + 1}`}
                        size="icon"
                        variant="ghost"
                        onClick={() => openEdit(p)}
                        className="h-8 w-8 text-sm-green-600 hover:text-sm-green-800 hover:bg-sm-green-100"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        data-ocid={`admin.product.delete_button.${idx + 1}`}
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDelete(p.id)}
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
        open={!!editProduct}
        onOpenChange={(open) => !open && setEditProduct(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Edit Product</DialogTitle>
          </DialogHeader>
          <ProductFormFields form={form} onChange={setForm} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditProduct(null)}>
              Cancel
            </Button>
            <Button
              data-ocid="admin.product.save_button"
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
