import { FilmTypes } from "./FilmTypes"
import { Rental } from "./Rental"

export type Films = {
    id?: number,
    name: string,
    type: FilmTypes,
    rented: boolean,
    days: number | null,
    rental: Rental | null
}