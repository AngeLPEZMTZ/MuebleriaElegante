import {
  AfterViewInit, Component, OnInit, OnDestroy, ViewChild,
  ChangeDetectorRef, ElementRef
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ContactoService } from '../../services/contacto';
import { Solicitud } from '../../models/solicitud';
import Swal from 'sweetalert2';
declare var M: any;
declare var $: any;

@Component({
  selector: 'app-contacto',
  standalone: false,
  styleUrl: './contacto.css',
  templateUrl: './contacto.html',
})
export class Contacto implements AfterViewInit,OnInit,OnDestroy{

  cargandoSolicitudes = true;
  confirmandoEliminacion = false;


@ViewChild('contactoForm') contactoForm?: NgForm;

  solicitudes: Solicitud[] = [];

suscripcion?: Subscription;

idEditar: string | null = null;

guardando = false;

error = '';

mensaje = '';

formulario: Solicitud = this.nuevoFormulario();
constructor(
  private servicio: ContactoService,
  private cdr: ChangeDetectorRef,
  private elemento: ElementRef<HTMLElement>
) {}
listaProductos: string[] = [
  'Portarretratos', 'Figuras Navideñas', 'Cortineros', 'Cuadros'
];
seleccionarProducto(producto: string, event: Event): void {
  const checkbox = event.target as HTMLInputElement;
  if (checkbox.checked) {
    if (!this.formulario.productosInteres.includes(producto)) {
      this.formulario.productosInteres.push(producto);
    }
  } else {
    this.formulario.productosInteres =
      this.formulario.productosInteres.filter(p => p !== producto);
  }
}


ngOnInit(): void { this.consultarSolicitudes(); }

ngOnDestroy(): void { this.suscripcion?.unsubscribe();
   const select = this.elemento.nativeElement.querySelector('#genero');
  if (select) M.FormSelect.getInstance(select)?.destroy();

 }

  ngAfterViewInit(): void {
    this.actualizarMaterialize();
  }
  titulo = "Contactanos..."
  nombre = "Nombre Completo:"
  email = "Email:"
  telefono = "Teléfono"
  genero = "Genero"
  productosInteres = "Productos de Interés"
  tipoContacto = "¿Por que nos contactas?"
  comentarios = "Comentarios"

  nuevoFormulario(): Solicitud {

return { nombre: '', email: '', telefono: '', genero: '',

productosInteres: [], tipoContacto: '', comentarios: '', };

}

consultarSolicitudes(): void {
  this.suscripcion?.unsubscribe();
  this.cargandoSolicitudes = true;
  this.error = '';
  let primeraConsulta = true;
  this.suscripcion = this.servicio.consultar().subscribe({
    next: datos => {
      this.solicitudes = datos;
      this.cargandoSolicitudes = false;
      this.cdr.detectChanges();
      if (primeraConsulta) {
        primeraConsulta = false;
        Swal.fire({ toast: true, position: 'top-end',
          icon: 'success', title: 'Solicitudes consultadas',
          showConfirmButton: false, timer: 2500 });
      }
    },
    error: error => {
      console.error(error);
      this.cargandoSolicitudes = false;
      this.error = 'No fue posible recuperar las solicitudes.';
      this.cdr.detectChanges();
      this.mostrarMensaje('error', 'Error de consulta', this.error);
    }
  });
}

async guardar(): Promise<void> {
  if (this.guardando) return;
  if (this.contactoForm?.invalid) {
    this.contactoForm.form.markAllAsTouched();
    this.mostrarMensaje('warning', 'Formulario incompleto',
      'Verifica los campos obligatorios.');
    return;
  }
  this.guardando = true;
  const editando = !!this.idEditar;
  try {
    if (this.idEditar) {
      await this.servicio.actualizar(this.idEditar, this.formulario);
    } else {
      await this.servicio.insertar(this.formulario);
    }
  } catch (error) {
    console.error(error);
    this.mostrarMensaje('error', '¡Ocurrió un error!',
      editando ? 'No fue posible actualizar.' : 'No fue posible guardar.');
    return;
  } finally {
  this.guardando = false;
  this.cdr.detectChanges();
}
  this.limpiar();
  this.mostrarMensaje('success',
    editando ? '¡Actualización exitosa!' : '¡Registro exitoso!',
    editando ? 'Solicitud actualizada.' : 'Solicitud registrada.');
}
editar(s: Solicitud): void {
  if (this.guardando) return;
  if (!s.id) {
    this.mostrarMensaje('error', 'Error de edición',
      'No fue posible identificar la solicitud.');
    return;
  }
  try {
    this.idEditar = s.id;
    this.formulario = {
      ...s,
      productosInteres: Array.isArray(s.productosInteres)
        ? [...s.productosInteres] : []
    };
    this.contactoForm?.resetForm(this.formulario);
    this.actualizarMaterialize();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    Swal.fire({ toast: true, position: 'top-end', icon: 'info',
      title: 'Solicitud lista para editar', showConfirmButton: false,
      timer: 3000, timerProgressBar: true });
  } catch (error) {
    console.error(error);
    this.mostrarMensaje('error', 'Error de edición',
      'No fue posible cargar los datos.');
  }
}

async eliminar(s: Solicitud): Promise<void> {
  if (this.guardando || this.confirmandoEliminacion) return;
  if (!s.id) {
    this.mostrarMensaje('error', 'Error de eliminación',
      'No fue posible identificar la solicitud.');
    return;
  }
  const id = s.id;
  this.confirmandoEliminacion = true;
  try {
    const resultado = await Swal.fire({
      title: '¿Eliminar solicitud?',
      text: 'Se eliminará la solicitud de ' + s.nombre,
      icon: 'warning', showCancelButton: true,
      confirmButtonColor: '#d33', cancelButtonColor: '#757575',
      confirmButtonText: 'Sí, eliminar', cancelButtonText: 'Cancelar',
      reverseButtons: true
    });
    if (!resultado.isConfirmed) return;
    this.guardando = true;
    this.cdr.detectChanges();
    await this.servicio.eliminar(id);
  } catch (error) {
    console.error(error);
    this.mostrarMensaje('error', 'Error de eliminación',
      'No fue posible eliminar la solicitud.');
    return;
  } finally {
    this.guardando = false;
    this.confirmandoEliminacion = false;
    this.cdr.detectChanges();
  }
  if (this.idEditar === id) this.limpiar();
  this.mostrarMensaje('success', '¡Solicitud eliminada!',
    'El registro se eliminó correctamente.');
}


limpiar(): void {
  this.formulario = this.nuevoFormulario();
  this.idEditar = null;
  this.contactoForm?.resetForm(this.formulario);
  this.actualizarMaterialize();
}


actualizarMaterialize(): void {
  this.cdr.detectChanges();
  const select = this.elemento.nativeElement.querySelector('#genero');
  if (select) {
    M.FormSelect.getInstance(select)?.destroy();
    M.FormSelect.init(select);
  }
  M.updateTextFields();
  const textarea =
    this.elemento.nativeElement.querySelector('#comentarios');
  if (textarea) M.textareaAutoResize(textarea);
}

mostrarMensaje(
  tipo: 'success' | 'error' | 'warning' | 'info',
  titulo: string, descripcion: string
): void {
  Swal.fire({
    icon: tipo, title: titulo, text: descripcion,
    confirmButtonText: 'Aceptar',
    confirmButtonColor: tipo === 'error' ? '#d33' : '#26a69a',
    background: '#ffffff', color: '#333333', width: 420
  });
}


}
