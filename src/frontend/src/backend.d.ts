import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Movie {
    imdbId: string;
    title: string;
    plot: string;
    year: string;
    qualityLabel: string;
    genre: string;
    imdbRating: string;
    poster: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addFavorite(imdbId: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    cacheMovie(movieInfo: Movie): Promise<void>;
    clearFavorites(): Promise<void>;
    getAllMovies(): Promise<Array<Movie>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFavorites(): Promise<Array<string>>;
    getMovie(imdbId: string): Promise<Movie | null>;
    getQualityLabel(imdbId: string): Promise<string>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    removeFavorite(imdbId: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
