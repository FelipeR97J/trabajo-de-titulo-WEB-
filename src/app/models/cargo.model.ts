import { Timestamp } from "rxjs/internal/operators/timestamp";

export class Cargo {

    constructor(

       public id: BigInteger,
       public nom_cargo: string,
       public deleted_at: Timestamp<any>
    ){}
}