import { Timestamp } from "rxjs/internal/operators/timestamp";
export class PedidoDetalle {

    constructor(
        public pedido_id: BigInteger,
        public despacho_id: BigInteger,
        public producto_id: BigInteger,
        public cantidad: number,
    
        public deleted_at?: Timestamp<any>

    ){}
}