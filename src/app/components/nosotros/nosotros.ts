import { Component } from '@angular/core';

@Component({
  selector: 'app-nosotros',
  standalone: false,
  styleUrl: './nosotros.css',
  templateUrl: './nosotros.html',
})
export class Nosotros {
  misionVision = [
    {
      titulo: "Mision",
      icono:"fa-regular fa-file-image fa-beat fa-xl ",
      color:" rgb(242, 206, 109)",
      descripcion: "Ser una tienda de articulos de decoracion que maneje materiales de calidad y precios",
      descripcion2:"Tener productos de variedad de acuerdo a las temporadas del año, contando siempre con un stock adecuado para que los clientes queden satisfechos",
    },
    {
      titulo: "Vision",
      icono:"fa-brands fa-pix fa-beat fa-xl",
      color:" rgb(242, 206, 109)",
      descripcion: "Nuestra Vision es llegar a ser una de las mejores empresas de ventas de articulos de  decoracion para el hogar.",
      descripcion2:"Tambien tenemos pensado impulsar la apertura de algunas sucursales adicionales en 5 años, proximadamente.",
    },
]
}
