import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Pedido{
    constructor(
        public id: BigInteger,
        public fecha_pedido: Date,
        public destino: string,
        public estado: string,
        public seguimiento: number,
        public cliente_id: BigInteger,
        public deleted_at: Timestamp<any>
    ){}

}