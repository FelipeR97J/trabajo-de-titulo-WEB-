import { Timestamp } from "rxjs/internal/operators/timestamp";
import { Vehiculo } from './vehiculo.model';
export class Despacho {

    constructor(

      
        public id: BigInteger,
        public fecha_despacho: Date,
        public estado_despacho: string,
        public vehiculo_id: BigInteger, 
        public users_id: BigInteger,
        public deleted_at: Timestamp<any>,
        public vehiculo: Vehiculo,
    

    ){}
}