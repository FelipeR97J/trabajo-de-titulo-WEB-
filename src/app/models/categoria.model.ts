import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Categoria {

    constructor(

       public id: BigInteger,
       public nom_categoria: string,
       public deleted_at: Timestamp<any>
    ){}
}