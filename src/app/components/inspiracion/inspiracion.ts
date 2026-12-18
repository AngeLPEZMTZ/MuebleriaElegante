import { Component } from '@angular/core';

@Component({
  selector: 'app-inspiracion',
  standalone: false,
  styleUrl: './inspiracion.css',
  templateUrl: './inspiracion.html',
})
export class Inspiracion {
    nieveActiva = true;
  // Cada copo tiene una posición y una velocidad distintas.
  copos = Array.from({ length: 38 }, (_, i) => ({
    izquierda: (i * 47) % 100,
    tamano: 7 + (i * 13) % 17,
    duracion: 6 + (i * 7) % 9,
    retraso: -(i * 3) % 14
  }));
  luces = Array.from({ length: 24 }, (_, i) => ({
    retraso: (i % 4) * 0.4,
    color: ['#f6d77b', '#df796b', '#a4d4af'][i % 3]
  }));
  colecciones = [
    {
      nombre: 'Navidad tradicional',
      descripcion: 'Combina rojo, verde, lazos y luces cálidas.',
      imagen: 'tradicional.jpg',
      icono: 'fa-solid fa-tree'
    },
    {
      nombre: 'Navidad artesanal',
      descripcion: 'Decora con barro, textiles y nacimientos mexicanos.',
      imagen: 'artesanal.jpg',
      icono: 'fa-solid fa-star'
    },
    {
      nombre: 'Navidad elegante',
      descripcion: 'Utiliza tonos crema, dorado, velas y follaje.',
      imagen: 'elegante.jpg',
      icono: 'fa-solid fa-gift'
    }
  ];
  galeria = [
    { imagen: 'nacimiento.jpg', titulo: 'Detalles artesanales' },
    { imagen: 'mesa.jpg', titulo: 'Una mesa para compartir' },
    { imagen: 'guirnalda.jpg', titulo: 'Rincones con luz' },
    { imagen: 'estrella.jpg', titulo: 'Pequeños detalles' }
  ];
  alternarNieve(): void {
    this.nieveActiva = !this.nieveActiva;
  }
}
