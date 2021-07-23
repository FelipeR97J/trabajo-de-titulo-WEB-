import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Insumo{
    constructor(
        public id: BigInteger,
        public nombre: string,
        public kilos: number,
        public kilos_minimos: number,
        // public stock: number,
        // public stock_critico: number,
        public categoria_id: BigInteger,
        public unidad_medida_id: BigInteger,
        public deleted_at: Timestamp<any>
    ){}

}