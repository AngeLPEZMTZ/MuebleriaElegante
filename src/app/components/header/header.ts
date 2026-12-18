import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
declare var M: any;
@Component({
  selector: 'app-header',
  standalone: false,
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header implements AfterViewInit, OnDestroy {
  

    // Referencia al slider del HTML
  @ViewChild('sliderHeader')
  sliderHeader!: ElementRef<HTMLDivElement>;

  // Instancia del Slider de Materialize
  private sliderInstance: any;

  inicio = [{
    titulo : "Silla Moderna Elegance",
    descripcion : "Silla moderna, elegante y cómoda, ideal para cualquier espacio.",
    img : "img/silla1.jpg"
  },
  {
    titulo : "Mesa Moderna Elegance",
    descripcion : "Mesa elegante y resistente, ideal para darle estilo a cualquier espacio.",
    img : "img/mesa1.jpg"
  },
  {
    titulo : "Sillón Moderno Comfort",
    descripcion : "Sillón elegante y cómodo, ideal para descansar y decorar cualquier espacio.",
    img : "img/sillon1.jpg"
  },
  {
    titulo : "Escritorio Moderno Elegance",
    descripcion : "Escritorio elegante y funcional, ideal para trabajar o estudiar con comodidad.",
    img : "img/escritorio1.jpg"
  },
  ]
  
  ngAfterViewInit(): void {
    const elemento = this.sliderHeader.nativeElement;
    // Verificar si existe una instancia anterior
    const instanciaAnterior = M.Slider.getInstance(elemento);
    if (instanciaAnterior) {
      instanciaAnterior.destroy();
    }
    // Inicializar Slider de Materialize
    this.sliderInstance = M.Slider.init(elemento, {
      indicators: true,
      height: 600,
      duration: 500,
      interval: 5000
    });
  }
  // Destruir Slider cuando Angular elimina el componente
  ngOnDestroy(): void {
    if (this.sliderInstance) {
      this.sliderInstance.destroy();
      this.sliderInstance = null;
    }
  }
}