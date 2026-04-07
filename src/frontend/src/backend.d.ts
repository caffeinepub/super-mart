import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Offer {
    id: string;
    title: string;
    active: boolean;
    description: string;
}
export interface MembershipContent {
    id: string;
    title: string;
    description: string;
}
export interface UserProfile {
    name: string;
}
export interface Product {
    id: string;
    inStock: boolean;
    name: string;
    description: string;
    category: string;
    price: number;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createMembershipContent(id: string, title: string, description: string): Promise<void>;
    createOffer(id: string, title: string, description: string, active: boolean): Promise<void>;
    createProduct(id: string, name: string, category: string, price: number, description: string, inStock: boolean): Promise<void>;
    deleteMembershipContent(id: string): Promise<void>;
    deleteOffer(id: string): Promise<void>;
    deleteProduct(id: string): Promise<void>;
    getActiveOffers(): Promise<Array<Offer>>;
    getAllMembershipContents(): Promise<Array<MembershipContent>>;
    getAllOffers(): Promise<Array<Offer>>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMembershipContent(id: string): Promise<MembershipContent>;
    getOffer(id: string): Promise<Offer>;
    getProduct(id: string): Promise<Product>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateMembershipContent(id: string, title: string, description: string): Promise<void>;
    updateOffer(id: string, title: string, description: string, active: boolean): Promise<void>;
    updateProduct(id: string, name: string, category: string, price: number, description: string, inStock: boolean): Promise<void>;
}
