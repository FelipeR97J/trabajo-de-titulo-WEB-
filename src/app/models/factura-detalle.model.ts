import { Timestamp } from "rxjs/internal/operators/timestamp";
import { Insumo } from './insumo.model';
export class FacturaDetalle {

    constructor(

        public factura_id: BigInteger,
        public insumo_id: BigInteger,
        public cantidad: number,
        public precio_unitario:number,
        public kilos_base: number,
        public deleted_at?: Timestamp<any>,
        public insumo?: Insumo
    ){}
}