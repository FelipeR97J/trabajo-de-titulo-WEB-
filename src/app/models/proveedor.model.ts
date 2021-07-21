import { Timestamp } from "rxjs/internal/operators/timestamp";
export class Proveedor {

    constructor(

      
        public id: BigInteger,
        public rut_proveedor: string,
        public nombre: string, 
        public direccion: string, 
        public nombre_contacto: string,
        public email: string,
        public telefono: number,
        public deleted_at: Timestamp<any>

    ){}
}