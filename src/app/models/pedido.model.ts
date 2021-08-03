import { Timestamp } from "rxjs/internal/operators/timestamp";
import { Producto } from './producto.model';
import { PedidoDetalle } from './pedido-detalle.modal';
export class Pedido{
    constructor(
        public id: BigInteger,
        public fecha_pedido: Date,
        public destino: string,
        public estado: string,
        public seguimiento: number,
        public cliente_id: BigInteger,
        public deleted_at: Timestamp<any>,
        public productos?: Producto,
        public detallePedido?: PedidoDetalle
    ){}

}