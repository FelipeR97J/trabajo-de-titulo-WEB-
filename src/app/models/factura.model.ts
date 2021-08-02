import { Timestamp } from "rxjs/internal/operators/timestamp";
import { Proveedor } from './proveedor.model';
export class Factura {

    constructor(

      
        public id: BigInteger,
        public folio: number,
        public fecha_factura: Date,
        public valor_total: number, 
        public proveedor_id: BigInteger, 
        public deleted_at: Timestamp<any>,
        public proveedor?: Proveedor
    ){}
}