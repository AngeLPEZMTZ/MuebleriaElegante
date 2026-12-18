import { Injectable,NgZone } from '@angular/core';
import { Observable } from 'rxjs';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInAnonymously, User } from 'firebase/auth';
import { getDatabase, ref, push, set, update, remove, onValue, Database } from 'firebase/database';
import { environment } from '../../environments/environment';
import { Solicitud } from '../models/solicitud';

@Injectable({ providedIn: 'root',})
export class ContactoService {
private inicioSesion?: Promise<User>;
private normalizarProductos(productos: unknown): string[] {
  if (Array.isArray(productos)) {
    return productos.filter(
      (producto): producto is string => typeof producto === 'string'
    );
  }
  return [];
}

private app = getApps().length ? getApp() : initializeApp(environment.firebaseConfig);

private auth = getAuth(this.app);

private database: Database = getDatabase(this.app);


constructor(private zone: NgZone) {}

private async obtenerUsuario(): Promise<User> {
  await this.auth.authStateReady();
  if (this.auth.currentUser) return this.auth.currentUser;

  if (!this.inicioSesion) {
    this.inicioSesion = signInAnonymously(this.auth)
      .then(credencial => credencial.user)
      .finally(() => { this.inicioSesion = undefined; });
  }
  return this.inicioSesion;
}


private async ruta(): Promise<string> {

const usuario = await this.obtenerUsuario();

return `solicitudes/${usuario.uid}`;

}


async insertar(solicitud: Solicitud): Promise<void> {
  const { id, ...datos } = solicitud;
  const nuevo = push(ref(this.database, await this.ruta()));
  await set(nuevo, {
    ...datos,
    productosInteres: this.normalizarProductos(solicitud.productosInteres),
    fechaRegistro: Date.now()
  });
}
async actualizar(id: string, solicitud: Solicitud): Promise<void> {
  const { id: ignorar, ...datos } = solicitud;
  const productos = this.normalizarProductos(solicitud.productosInteres);
  await update(ref(this.database, `${await this.ruta()}/${id}`), {
    ...datos,
    productosInteres: productos.length ? productos : null
  });
}

async eliminar(id: string): Promise<void> {

await remove(ref(this.database, `${await this.ruta()}/${id}`));

}
consultar(): Observable<Solicitud[]> {
  return new Observable<Solicitud[]>(observer => {
    let activo = true;
    let detener: (() => void) | undefined;
    this.ruta().then(ruta => {
      if (!activo) return;
      detener = onValue(ref(this.database, ruta), snapshot => {
        const datos = snapshot.val() || {};
        const registros: Solicitud[] = Object.keys(datos).map(id => ({
          ...datos[id],
          id,
          genero: datos[id].genero || '',
          productosInteres: this.normalizarProductos(
            datos[id].productosInteres
          )
        }));
        this.zone.run(() => observer.next(registros));
      }, error => this.zone.run(() => observer.error(error)));
      if (!activo) detener();
    }).catch(error => {
      if (activo) this.zone.run(() => observer.error(error));
    });
    return () => { activo = false; detener?.(); };
  });
}

}