import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Unidad {

    constructor(

        public id: BigInteger,
        public nom_unidad: string,
        public abreviatura: string,
        public deleted_at: Timestamp<any>
    ){}
}