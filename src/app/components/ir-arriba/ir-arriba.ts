import { Component ,HostListener,OnInit} from '@angular/core';

@Component({
  selector: 'app-ir-arriba',
  standalone: false,
  styleUrl: './ir-arriba.css',
  templateUrl: './ir-arriba.html',
})
export class IrArriba implements OnInit {
  mostrarBoton = false;
  ngOnInit(): void {
    this.detectarScroll();
  }
  @HostListener('window:scroll')
  detectarScroll(): void {
    this.mostrarBoton = window.scrollY > 300;
  }
  irArriba(): void {
    const reducir = window.matchMedia(
      '(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducir ? 'auto' : 'smooth' });
  }
}

