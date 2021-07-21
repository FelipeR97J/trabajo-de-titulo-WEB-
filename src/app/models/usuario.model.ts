import { Timestamp } from "rxjs/internal/operators/timestamp";

export class Usuario {

    constructor(

       public id: BigInteger,
       public rut: string,
       public nombre: string, 
       public apellido: string,
       public email: string, 
       public email_verified_at: string,
       public direccion: string,
       public sexo: string,
       public password: string,
       public cargo_id: BigInteger,
    //    public nom_cargo: string,
       public fecha_nacimiento: Date,
       public deleted_at: Timestamp<any>
    ){}
}