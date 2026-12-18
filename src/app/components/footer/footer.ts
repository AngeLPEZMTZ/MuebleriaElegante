import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  
  copyrigth = "©️ 2016 Muebleria, todos los derechos reservadas 2026"
  titulo = "Mueblería Elegance"
  descripcion = "Encuentra los mejores muebles para tu hogar. Calidad, comodidad y elegancia en un solo lugar."
  social = "Nuestras Redes Sociales"
  redes = [
    {
      nombre : "Facebook",
      icono : "fa-brands fa-facebook",
      link : "https://www.facebook.com/?locale=es_LA"
    },
    {
      nombre : "Instagram",
      icono : "fa-brands fa-instagram",
      link : "https://www.instagram.com/"
    },
    {
      nombre : "X",
      icono : "fa-brands fa-x-twitter",
      link : "https://x.com/?lang=es"
    }
  ]
}