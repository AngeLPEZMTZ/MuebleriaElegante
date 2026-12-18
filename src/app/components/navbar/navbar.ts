import { Component, AfterViewInit } from '@angular/core';
declare var M: any;
@Component({
  selector: 'app-navbar',
  standalone: false,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements AfterViewInit {
 
  nombreEmpresa = "Muebleria Pro"
  opciones = [{
    nombre : "Inicio",
    icono : "fa-solid fa-house",
    ruta : "/inicio"
  },
  {
    nombre : "Productos",
    icono : "fa-solid fa-box",
    ruta : "/productos"
  },
  {
    nombre : "Promociones",
    icono : "fa-solid fa-tags",
    ruta : "/productos"
  },
    {
    nombre : "Categorias",
    icono : "fa-solid fa-palette",
    ruta : "/categorias"
  },
    {
    nombre : "Nosotros",
    icono : "fa-solid fa-tags",
    ruta : "/nosotros"
  },
      {
    nombre : "Inspiracion",
    icono : "fa-solid fa-lightbulb",
    ruta : "/inspiracion"
  },
  {
    nombre : "Contacto",
    icono : "fa-solid fa-tags",
    ruta : "/contacto"
  },
  {
    nombre : "Redes Sociales",
    icono : "fa-solid fa-globe",
    ruta : "/footer"
  }
  

  ]
   ngAfterViewInit(): void {
    M.Sidenav.init(document.querySelectorAll('.sidenav'));

  }
}