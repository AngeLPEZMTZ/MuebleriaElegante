import { Component } from '@angular/core';

@Component({
  selector: 'app-categorias',
  standalone: false,
  styleUrl: './categorias.css',
  templateUrl: './categorias.html',
})
export class Categorias {
  categoriaSeleccionada = 'todos';
  categorias = [
    { id: 'todos', nombre: 'Todos',
      icono: 'fa-solid fa-border-all' },
    { id: 'jarrones', nombre: 'Jarrones',
      icono: 'fa-solid fa-leaf' },
    { id: 'lamparas', nombre: 'Lámparas',
      icono: 'fa-solid fa-lightbulb' },
    { id: 'cojines', nombre: 'Cojines',
      icono: 'fa-solid fa-couch' }
  ];
  productos = [
    {
      id: 1,
      nombre: 'Jarrón artesanal',
      descripcion: 'Elaborado en cerámica con diseño artesanal.',
      precio: 350,
      imagen: 'img/catalogo/jarrones/producto1.jpg',
      categoria: 'jarrones'
    },
    {
      id: 2,
      nombre: 'Jarrón minimalista',
      descripcion: 'Diseño moderno para decorar el hogar.',
      precio: 420,
      imagen: 'img/catalogo/jarrones/producto2.jpg',
      categoria: 'jarrones'
    },
    {
      id: 3,
      nombre: 'Lámpara de mesa',
      descripcion: 'Iluminación cálida y decorativa.',
      precio: 650,
      imagen: 'img/catalogo/lamparas/producto1.jpg',
      categoria: 'lamparas'
    },
    {
      id: 4,
      nombre: 'Lámpara de piso',
      descripcion: 'Ideal para salas y recámaras.',
      precio: 890,
      imagen: 'img/catalogo/lamparas/producto2.jpg',
      categoria: 'lamparas'
    },
    {
      id: 5,
      nombre: 'Cojín bordado',
      descripcion: 'Decoración con diseño artesanal.',
      precio: 250,
      imagen: 'img/catalogo/textiles/producto1.jpg',
      categoria: 'cojines'
    },
    {
      id: 6,
      nombre: 'Cojín decorativo',
      descripcion: 'Textura suave y colores neutros.',
      precio: 280,
      imagen: 'img/catalogo/textiles/producto2.jpg',
      categoria: 'cojines'
    }
  ];
productosFiltrados = [...this.productos];

filtrarCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;
    if (categoria === 'todos') {
      this.productosFiltrados = [...this.productos];
    } else {
      this.productosFiltrados = this.productos.filter(
        producto => producto.categoria === categoria
      );
    }
  }
}
