import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Reservation {
    date: string;
    name: string;
    message?: string;
    timestamp: Time;
    phone: string;
    guests: bigint;
}
export type Time = bigint;
export interface backendInterface {
    getAllReservations(): Promise<Array<Reservation>>;
    getReservation(id: bigint): Promise<Reservation>;
    getReservationsByName(name: string): Promise<Array<Reservation>>;
    submitReservation(name: string, phone: string, date: string, guests: bigint, message: string | null): Promise<bigint>;
}
