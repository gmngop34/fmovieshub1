import Map "mo:core/Map";
import Set "mo:core/Set";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Order "mo:core/Order";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  module Movie {
    public func compare(a : Movie, b : Movie) : Order.Order {
      Text.compare(a.imdbId, b.imdbId);
    };
  };

  type Movie = {
    imdbId : Text;
    title : Text;
    year : Text;
    poster : Text;
    imdbRating : Text;
    plot : Text;
    genre : Text;
    qualityLabel : Text;
  };

  let movies = Map.empty<Text, Movie>();

  let userFavorites = Map.empty<Principal, Set.Set<Text>>();

  let defaultQualityLabel = "WebRip";

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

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

  public shared ({ caller }) func cacheMovie(movieInfo : Movie) : async () {
    movies.add(movieInfo.imdbId, movieInfo);
  };

  public query ({ caller }) func getMovie(imdbId : Text) : async ?Movie {
    movies.get(imdbId);
  };

  public query ({ caller }) func getAllMovies() : async [Movie] {
    movies.values().toArray().sort();
  };

  public shared ({ caller }) func addFavorite(imdbId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can add favorites");
    };
    var favorites = switch (userFavorites.get(caller)) {
      case (null) {
        Set.empty<Text>();
      };
      case (?existing) { existing };
    };
    favorites.add(imdbId);
    userFavorites.add(caller, favorites);
  };

  public shared ({ caller }) func removeFavorite(imdbId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can remove favorites");
    };
    switch (userFavorites.get(caller)) {
      case (null) {
        Runtime.trap("No favorites found for user.");
      };
      case (?favorites) {
        if (not favorites.contains(imdbId)) {
          Runtime.trap("Favorite not found");
        };
        favorites.remove(imdbId);
        userFavorites.add(caller, favorites);
      };
    };
  };

  public query ({ caller }) func getFavorites() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can list favorites");
    };
    switch (userFavorites.get(caller)) {
      case (null) { [] };
      case (?favorites) { favorites.toArray() };
    };
  };

  public query ({ caller }) func getQualityLabel(imdbId : Text) : async Text {
    switch (movies.get(imdbId)) {
      case (?movie) { movie.qualityLabel };
      case (null) { defaultQualityLabel };
    };
  };

  public shared ({ caller }) func clearFavorites() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can clear favorites");
    };
    userFavorites.remove(caller);
  };

  func getOrCreateFavorites(user : Principal) : Set.Set<Text> {
    switch (userFavorites.get(user)) {
      case (null) {
        let favorites = Set.empty<Text>();
        userFavorites.add(user, favorites);
        favorites;
      };
      case (?favorites) { favorites };
    };
  };
};
