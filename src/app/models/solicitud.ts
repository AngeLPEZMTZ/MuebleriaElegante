export interface Solicitud {
    id?:string;
    nombre:string;
    email:string;
    telefono:string;
    genero:string;
    productosInteres: string[];
    tipoContacto: string;
    comentarios: string;
    fechaRegistro?: number;
}
