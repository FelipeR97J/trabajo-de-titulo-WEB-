import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Vehiculo {

    constructor(

       public id: BigInteger,
       public patente: string,
       public estado:  string,
       public deleted_at: Timestamp<any>
    ){}
}