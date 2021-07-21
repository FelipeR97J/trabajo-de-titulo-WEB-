import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Cliente {

    constructor(

      
        public id: BigInteger,
        public rut_cliente: string,
        public nombre: string, 
        public apellido: string, 
        public email: string, 
        public direccion: string,
        public telefono: number,
        public deleted_at: Timestamp<any>
    ){}
}