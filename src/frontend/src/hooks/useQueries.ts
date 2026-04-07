import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { MembershipContent, Offer, Product } from "../backend.d";
import { useActor } from "./useActor";

// ─── Products ────────────────────────────────────────────────────────────────

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProductsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "all") return actor.getAllProducts();
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: Omit<Product, "">) => {
      if (!actor) throw new Error("Actor not available");
      await actor.createProduct(
        p.id,
        p.name,
        p.category,
        p.price,
        p.description,
        p.inStock,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: Product) => {
      if (!actor) throw new Error("Actor not available");
      await actor.updateProduct(
        p.id,
        p.name,
        p.category,
        p.price,
        p.description,
        p.inStock,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useDeleteProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      await actor.deleteProduct(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

// ─── Offers ──────────────────────────────────────────────────────────────────

export function useGetAllOffers() {
  const { actor, isFetching } = useActor();
  return useQuery<Offer[]>({
    queryKey: ["offers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOffers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetActiveOffers() {
  const { actor, isFetching } = useActor();
  return useQuery<Offer[]>({
    queryKey: ["offers", "active"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveOffers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateOffer() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (o: Offer) => {
      if (!actor) throw new Error("Actor not available");
      await actor.createOffer(o.id, o.title, o.description, o.active);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["offers"] }),
  });
}

export function useUpdateOffer() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (o: Offer) => {
      if (!actor) throw new Error("Actor not available");
      await actor.updateOffer(o.id, o.title, o.description, o.active);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["offers"] }),
  });
}

export function useDeleteOffer() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      await actor.deleteOffer(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["offers"] }),
  });
}

// ─── Membership Content ───────────────────────────────────────────────────────

export function useGetAllMembershipContents() {
  const { actor, isFetching } = useActor();
  return useQuery<MembershipContent[]>({
    queryKey: ["membership"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMembershipContents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateMembershipContent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (m: MembershipContent) => {
      if (!actor) throw new Error("Actor not available");
      await actor.createMembershipContent(m.id, m.title, m.description);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["membership"] }),
  });
}

export function useUpdateMembershipContent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (m: MembershipContent) => {
      if (!actor) throw new Error("Actor not available");
      await actor.updateMembershipContent(m.id, m.title, m.description);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["membership"] }),
  });
}

export function useDeleteMembershipContent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      await actor.deleteMembershipContent(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["membership"] }),
  });
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}
