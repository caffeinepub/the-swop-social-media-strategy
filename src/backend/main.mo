import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";



actor {
  type FormSubmission = {
    name : Text;
    email : Text;
    message : Text;
  };

  module FormSubmission {
    public func compare(sub1 : FormSubmission, sub2 : FormSubmission) : Order.Order {
      switch (Text.compare(sub1.name, sub2.name)) {
        case (#equal) { Text.compare(sub1.email, sub2.email) };
        case (order) { order };
      };
    };
  };

  var nextSubmissionId = 0;
  let submissions = Map.empty<Nat, FormSubmission>();
  var ownerPrincipal : Principal = Principal.fromText("2vxsx-fae");
  var adminPrincipal : Principal = Principal.fromText("2vxsx-fae");
  var ownerInitialized = false;

  // Site copy text storage: key -> value
  let siteContent = Map.empty<Text, Text>();

  func getNextSubmissionId() : Nat {
    let id = nextSubmissionId;
    nextSubmissionId += 1;
    id;
  };

  public shared ({ caller }) func submitForm(name : Text, email : Text, message : Text) : async () {
    let submission : FormSubmission = { name; email; message };
    let id = getNextSubmissionId();
    submissions.add(id, submission);
  };

  public shared ({ caller }) func initOwner() : async () {
    if (ownerInitialized) {
      Runtime.trap("403: initOwner: Owner already initialized");
    };
    ownerPrincipal := caller;
    adminPrincipal := caller;
    ownerInitialized := true;
  };

  public shared ({ caller }) func setAdmin(newAdmin : Principal) : async () {
    if (caller != ownerPrincipal) {
      Runtime.trap("403: setAdmin: Only the owner can set the admin");
    };
    adminPrincipal := newAdmin;
  };

  public query func getAdminPrincipal() : async Principal {
    adminPrincipal;
  };

  public query func isOwnerInitialized() : async Bool {
    ownerInitialized;
  };

  public shared ({ caller }) func getAllSubmissions() : async [FormSubmission] {
    if (caller != adminPrincipal) { Runtime.trap("403: getAllSubmissions: Only admin can access form submissions") };
    submissions.values().toArray().sort();
  };

  public shared ({ caller }) func getSubmission(id : Nat) : async FormSubmission {
    if (caller != adminPrincipal) { Runtime.trap("403: getSubmission: Only admin can access form submissions") };
    switch (submissions.get(id)) {
      case (null) { Runtime.trap("404: getSubmission: Submission does not exist") };
      case (?submission) { submission };
    };
  };

  public shared ({ caller }) func deleteSubmission(id : Nat) : async () {
    if (caller != adminPrincipal) { Runtime.trap("403: deleteSubmission: Only admin can delete form submissions") };
    if (not submissions.containsKey(id)) {
      Runtime.trap("404: deleteSubmission: Submission does not exist");
    };
    submissions.remove(id);
  };

  // ─── Site Content API ────────────────────────────────────────────────────

  // Returns all content as key-value pairs
  public query func getSiteContent() : async [(Text, Text)] {
    siteContent.entries().toArray();
  };

  // Set a single content key (admin only)
  public shared ({ caller }) func setSiteContent(key : Text, value : Text) : async () {
    if (caller != adminPrincipal) {
      Runtime.trap("403: setSiteContent: Only admin can update site content");
    };
    siteContent.add(key, value);
  };

  // Set multiple content keys at once (admin only)
  public shared ({ caller }) func setSiteContentBatch(entries : [(Text, Text)]) : async () {
    if (caller != adminPrincipal) {
      Runtime.trap("403: setSiteContentBatch: Only admin can update site content");
    };
    for ((key, value) in entries.vals()) {
      siteContent.add(key, value);
    };
  };
};
