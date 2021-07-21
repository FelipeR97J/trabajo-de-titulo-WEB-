export class Produccion {

    constructor(

       public id: BigInteger,
       public cantidad_litros: number,
       public fecha_produccion: Date, 
       public receta_id: BigInteger, 
       public users_id: BigInteger,

 
    ){}
}