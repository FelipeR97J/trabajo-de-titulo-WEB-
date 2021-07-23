
export interface InsumoForm {
    id: BigInteger,
    nombre: string,
    kilos: number,
    kilos_minimos: number,
    // stock: number,
    // stock_critico: number,
    categoria_id: BigInteger,
    unidad_medida_id: BigInteger
}