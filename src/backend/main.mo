import Map "mo:core/Map";
import Text "mo:core/Text";
import Float "mo:core/Float";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  // Product Types
  type Product = {
    id : Text;
    name : Text;
    category : Text;
    price : Float;
    description : Text;
    inStock : Bool;
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p1.id, p2.id);
    };
  };

  // Offer Types
  type Offer = {
    id : Text;
    title : Text;
    description : Text;
    active : Bool;
  };

  module Offer {
    public func compare(o1 : Offer, o2 : Offer) : Order.Order {
      Text.compare(o1.id, o2.id);
    };
  };

  // Membership Content Types
  type MembershipContent = {
    id : Text;
    title : Text;
    description : Text;
  };

  module MembershipContent {
    public func compare(m1 : MembershipContent, m2 : MembershipContent) : Order.Order {
      Text.compare(m1.id, m2.id);
    };
  };

  // Persistent Storage
  let userProfiles = Map.empty<Principal, UserProfile>();
  let products = Map.empty<Text, Product>();
  let offers = Map.empty<Text, Offer>();
  let membershipContents = Map.empty<Text, MembershipContent>();

  // Initialize access control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Seed data on canister deployment
  system func preupgrade() {
    products.clear();
    offers.clear();
    membershipContents.clear();
  };

  system func postupgrade() {
    // Seed Products
    addSampleProduct("1", "Apple", "Fruits", 0.99, "Fresh red apples", true);
    addSampleProduct("2", "Carrot", "Vegetables", 0.59, "Organic carrots", true);
    addSampleProduct("3", "Chips", "Snacks", 1.99, "Potato chips", true);
    addSampleProduct("4", "Milk", "Dairy", 2.49, "Whole milk", true);
    addSampleProduct("5", "Banana", "Fruits", 0.69, "Sweet bananas", true);
    addSampleProduct("6", "Lettuce", "Vegetables", 1.29, "Fresh lettuce", true);

    // Seed Offers
    addSampleOffer("1", "Buy 1 Get 1 on Snacks", "Get two snacks for the price of one", true);
    addSampleOffer("2", "10% Discount on Vegetables", "Save 10% on all vegetables", true);

    // Seed Membership Content
    addSampleMembershipContent("1", "Earn Points", "Earn points on every purchase");
    addSampleMembershipContent("2", "Member Discounts", "Exclusive discounts for members");
    addSampleMembershipContent("3", "Birthday Rewards", "Special rewards on your birthday");
  };

  // Product Helper Function
  func addSampleProduct(id : Text, name : Text, category : Text, price : Float, description : Text, inStock : Bool) {
    let product : Product = {
      id;
      name;
      category;
      price;
      description;
      inStock;
    };
    products.add(id, product);
  };

  // Offer Helper Function
  func addSampleOffer(id : Text, title : Text, description : Text, active : Bool) {
    let offer : Offer = {
      id;
      title;
      description;
      active;
    };
    offers.add(id, offer);
  };

  // Membership Content Helper Function
  func addSampleMembershipContent(id : Text, title : Text, description : Text) {
    let membershipContent : MembershipContent = {
      id;
      title;
      description;
    };
    membershipContents.add(id, membershipContent);
  };

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product CRUD
  public shared ({ caller }) func createProduct(id : Text, name : Text, category : Text, price : Float, description : Text, inStock : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create products");
    };
    let product : Product = {
      id;
      name;
      category;
      price;
      description;
      inStock;
    };
    products.add(id, product);
  };

  public shared ({ caller }) func updateProduct(id : Text, name : Text, category : Text, price : Float, description : Text, inStock : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?_) {
        let updatedProduct : Product = {
          id;
          name;
          category;
          price;
          description;
          inStock;
        };
        products.add(id, updatedProduct);
      };
    };
  };

  public shared ({ caller }) func deleteProduct(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    products.remove(id);
  };

  public query func getProduct(id : Text) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(func(p) { p.category == category }).sort();
  };

  // Offer CRUD
  public shared ({ caller }) func createOffer(id : Text, title : Text, description : Text, active : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create offers");
    };
    let offer : Offer = {
      id;
      title;
      description;
      active;
    };
    offers.add(id, offer);
  };

  public shared ({ caller }) func updateOffer(id : Text, title : Text, description : Text, active : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update offers");
    };
    switch (offers.get(id)) {
      case (null) { Runtime.trap("Offer not found") };
      case (?_) {
        let updatedOffer : Offer = {
          id;
          title;
          description;
          active;
        };
        offers.add(id, updatedOffer);
      };
    };
  };

  public shared ({ caller }) func deleteOffer(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete offers");
    };
    offers.remove(id);
  };

  public query func getOffer(id : Text) : async Offer {
    switch (offers.get(id)) {
      case (null) { Runtime.trap("Offer not found") };
      case (?offer) { offer };
    };
  };

  public query func getAllOffers() : async [Offer] {
    offers.values().toArray().sort();
  };

  public query func getActiveOffers() : async [Offer] {
    offers.values().toArray().filter(func(o) { o.active }).sort();
  };

  // Membership Content CRUD
  public shared ({ caller }) func createMembershipContent(id : Text, title : Text, description : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create membership content");
    };
    let membershipContent : MembershipContent = {
      id;
      title;
      description;
    };
    membershipContents.add(id, membershipContent);
  };

  public shared ({ caller }) func updateMembershipContent(id : Text, title : Text, description : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update membership content");
    };
    switch (membershipContents.get(id)) {
      case (null) { Runtime.trap("Membership content not found") };
      case (?_) {
        let updatedMembershipContent : MembershipContent = {
          id;
          title;
          description;
        };
        membershipContents.add(id, updatedMembershipContent);
      };
    };
  };

  public shared ({ caller }) func deleteMembershipContent(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete membership content");
    };
    membershipContents.remove(id);
  };

  public query func getMembershipContent(id : Text) : async MembershipContent {
    switch (membershipContents.get(id)) {
      case (null) { Runtime.trap("Membership content not found") };
      case (?content) { content };
    };
  };

  public query func getAllMembershipContents() : async [MembershipContent] {
    membershipContents.values().toArray().sort();
  };
};
