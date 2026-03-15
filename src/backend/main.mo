import Time "mo:core/Time";
import Array "mo:core/Array";
import List "mo:core/List";
import Int "mo:core/Int";
import Order "mo:core/Order";

actor {
  type Submission = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module Submission {
    public func compare(a : Submission, b : Submission) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let submissions = List.empty<Submission>();

  public shared ({ caller }) func submit(name : Text, email : Text, subject : Text, message : Text) : async () {
    let submission : Submission = {
      name;
      email;
      subject;
      message;
      timestamp = Time.now();
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.toArray().sort();
  };
};
