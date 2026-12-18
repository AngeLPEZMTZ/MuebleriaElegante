import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Promociones } from './components/promociones/promociones';
import { Contacto } from './components/contacto/contacto';
import { FormsModule } from '@angular/forms';
import { IrArriba } from './components/ir-arriba/ir-arriba';
import { Nosotros } from './components/nosotros/nosotros';
import { Categorias } from './components/categorias/categorias';
import { Inspiracion } from './components/inspiracion/inspiracion';

// Dentro de @NgModule:

// declarations: [AppComponent, ContactoComponent],

// imports: [BrowserModule, AppRoutingModule, FormsModule]

@NgModule({
  declarations: [
    App,
    Navbar,
    Header,
    Footer,
    Promociones,
    Contacto,
    IrArriba,
    Nosotros,
    Categorias,
    Inspiracion,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [Navbar /*Header, App,Footer, Promociones, Contacto, IrArriba*/],
})
export class AppModule {}
