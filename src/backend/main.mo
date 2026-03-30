import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Text "mo:core/Text";

actor {
  type Reservation = {
    name : Text;
    phone : Text;
    date : Text;
    guests : Nat;
    message : ?Text;
    timestamp : Time.Time;
  };

  module Reservation {
    public func compare(r1 : Reservation, r2 : Reservation) : Order.Order {
      Int.compare(r1.timestamp, r2.timestamp);
    };
  };

  var nextId = 0;
  let reservations = Map.empty<Nat, Reservation>();

  public shared ({ caller }) func submitReservation(name : Text, phone : Text, date : Text, guests : Nat, message : ?Text) : async Nat {
    let id = nextId;
    let reservation : Reservation = {
      name;
      phone;
      date;
      guests;
      message;
      timestamp = Time.now();
    };
    reservations.add(id, reservation);
    nextId += 1;
    id;
  };

  public query ({ caller }) func getAllReservations() : async [Reservation] {
    reservations.values().toArray().sort();
  };

  public query ({ caller }) func getReservation(id : Nat) : async Reservation {
    switch (reservations.get(id)) {
      case (null) { Runtime.trap("Reservation not found") };
      case (?reservation) { reservation };
    };
  };

  public query ({ caller }) func getReservationsByName(name : Text) : async [Reservation] {
    let filtered = reservations.values().filter(func(r) { r.name == name });
    filtered.toArray().sort();
  };
};
