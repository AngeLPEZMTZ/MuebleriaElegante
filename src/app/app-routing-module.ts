import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Promociones } from './components/promociones/promociones';
import { Contacto } from './components/contacto/contacto';
import { Nosotros } from './components/nosotros/nosotros';
import { Categorias } from './components/categorias/categorias';
import { Inspiracion } from './components/inspiracion/inspiracion';

const routes: Routes = [
    { path: '', redirectTo: '/inicio', pathMatch: 'full' },
    { path: 'inicio', component: Header },
    { path: 'productos', component: Promociones },
    { path: 'contacto', component: Contacto },
    { path: 'redes', component: Footer },
    { path: 'nosotros', component: Nosotros },
    { path: 'categorias', component: Categorias},
    { path: 'inspiracion', component: Inspiracion},
    { path: '**', component: Header },
 ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
