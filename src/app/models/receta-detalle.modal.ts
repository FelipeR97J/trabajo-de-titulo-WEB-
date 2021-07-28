import { Timestamp } from "rxjs/internal/operators/timestamp";
export class RecetaDetalle {

    constructor(

        public insumo_id: BigInteger,
        public receta_id: BigInteger,
        public cantidad: number,
      

        public deleted_at?: Timestamp<any>

    ){}
}