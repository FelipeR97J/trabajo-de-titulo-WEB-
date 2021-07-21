import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Producto {

    constructor(

       public id: BigInteger,
       public nom_producto: string,
       public stock: number, 
       public stock_critico: number, 
       public almacenaje_id: BigInteger,
       public tipo_producto_id: BigInteger,
       public deleted_at: Timestamp<any>
    ){}
}