import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Receta {

    constructor(

        public id?: BigInteger,
        public nombre?: string,
        public litros_base?: number,
        public producto_id?: BigInteger,
        public deleted_at?: Timestamp<any>,
       
    ){}
}