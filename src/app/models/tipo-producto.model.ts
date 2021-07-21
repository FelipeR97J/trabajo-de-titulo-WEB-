import { Timestamp } from "rxjs/internal/operators/timestamp";
export class TipoProducto {

    constructor(

       public id: BigInteger,
       public nombre: string,
       public descripcion: string,
       public deleted_at: Timestamp<any>
    ){}
}