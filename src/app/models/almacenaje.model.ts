import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Almacenaje {

    constructor(

       public id: BigInteger,
       public nombre: string,
       public capacidad: number,
       public cantidad: number,
       public deleted_at: Timestamp<any>
    ){}
}