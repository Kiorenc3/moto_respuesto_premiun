import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { PresupuestoItem } from './presupuesto.model';

@Injectable({
  providedIn: 'root',
})
export class PresupuestoService {
  // Propiedad para almacenar los datos mockeados en el servicio
  private readonly items: PresupuestoItem[] = [
    { 
      id: 1, 
      nombre: 'Kit de Transmisión Racing (Reforzado)', 
      valor: 145000, 
      categoria: 'Transmisión', 
      popular: true, 
      sku: 'TX-RACING-01', 
      imagen: 'images/kit_transmision.png',
      descripcion: 'Kit completo de tracción de paso 520 reforzado con orings de alta densidad. Diseñado para optimizar la aceleración y la durabilidad de la tracción, reduciendo ruidos mecánicos.',
      compatibilidad: 'Yamaha YZF-R3, Kawasaki Ninja 400, KTM Duke 390',
      marca: 'DID / JT Sprockets'
    },
    { 
      id: 2, 
      nombre: 'Pastillas de Freno Delanteras Brembo', 
      valor: 68000, 
      categoria: 'Frenos', 
      popular: true, 
      sku: 'BR-PAST-04', 
      imagen: 'images/pastillas_freno.png',
      descripcion: 'Pastillas con compuesto sinterizado que garantizan una frenada potente y predecible a cualquier temperatura de funcionamiento. Excelente rendimiento en seco y mojado.',
      compatibilidad: 'Honda CB190R, Suzuki Gixxer 250, Yamaha FZ25, KTM Duke 200',
      marca: 'Brembo Italy'
    },
    { 
      id: 3, 
      nombre: 'Aceite Sintético Motul 7100 4T 10W40', 
      valor: 75000, 
      categoria: 'Lubricantes', 
      popular: false, 
      sku: 'MT-7100-10W40', 
      imagen: 'images/aceite_motul.png',
      descripcion: 'Lubricante 100% sintético con ésteres que protege el motor y la caja de velocidades del desgaste extremo. Facilita los cambios de marcha de forma suave.',
      compatibilidad: 'Motores 4 Tiempos deportivos o de uso diario',
      marca: 'Motul France'
    },
    { 
      id: 4, 
      nombre: 'Llanta Deportiva Michelin Road 6', 
      valor: 420000, 
      categoria: 'Llantas', 
      popular: true, 
      sku: 'MC-ROAD6-17', 
      imagen: 'images/llanta_michelin.png',
      descripcion: 'La llanta premium de referencia para lluvia y turismo. Fabricada con tecnología 2CT+ de sílice de última generación que prolonga el kilometraje útil y el agarre.',
      compatibilidad: 'Medida 120/70 R17 (Motos Sport/Touring de mediano y alto cilindraje)',
      marca: 'Michelin'
    },
    { 
      id: 5, 
      nombre: 'Batería de Gel Yuasa 12V 9Ah', 
      valor: 185000, 
      categoria: 'Eléctrico', 
      popular: false, 
      sku: 'YS-BAT-12V', 
      imagen: 'images/bateria_gel.png',
      descripcion: 'Batería sellada de gel sellada VRLA libre de mantenimiento. Alta potencia de arranque en frío (CCA) y resistencia superior a las vibraciones en asfalto y destapados.',
      compatibilidad: 'Pulsar 200 NS, Suzuki DR650, Yamaha XT660R',
      marca: 'Yuasa Japan'
    },
    { 
      id: 6, 
      nombre: 'Filtro de Aire de Alto Flujo K&N', 
      valor: 95000, 
      categoria: 'Filtros', 
      popular: false, 
      sku: 'KN-FILT-99', 
      imagen: 'images/filtro_aire.png',
      descripcion: 'Filtro lavable de alto flujo que incrementa el flujo de aire al motor en un 50% aumentando la potencia y respuesta del acelerador. Garantía millonaria de por vida.',
      compatibilidad: 'KTM Duke 200/250/390 (Todos los modelos), Husqvarna 401',
      marca: 'K&N USA'
    }
  ];

  // URL de la API del backend. Detecta automáticamente si está en producción o desarrollo local.
  // IMPORTANTE: Reemplaza la URL de abajo con la dirección real que te asigne Render al desplegar el backend.
  private readonly apiUrl = typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
    ? 'https://moto-respuesto-premiun.onrender.com/api/presupuestos'
    : 'http://localhost:8080/api/presupuestos';

  constructor(private readonly http: HttpClient) {}

  /**
   * Obtiene la lista de ítems del presupuesto.
   * Realiza una petición GET al backend Spring Boot y cae de forma segura (fallback)
   * a los datos locales si el servidor de backend está offline.
   */
  getPresupuesto(): Observable<PresupuestoItem[]> {
    return this.http.get<PresupuestoItem[]>(this.apiUrl).pipe(
      catchError((error) => {
        console.warn('API del Backend fuera de línea. Utilizando datos de respaldo locales.', error);
        return of(this.items);
      })
    );
  }

  /**
   * Agrega un nuevo repuesto al catálogo.
   * Realiza una petición POST al backend y cae de forma segura (fallback)
   * insertándolo en el array local en memoria del navegador si el servidor está offline.
   */
  addPresupuesto(item: PresupuestoItem): Observable<PresupuestoItem> {
    return this.http.post<PresupuestoItem>(this.apiUrl, item).pipe(
      catchError((error) => {
        console.warn('API del Backend fuera de línea al agregar. Guardando en memoria local (fallback).', error);
        const maxId = this.items.reduce((max, i) => i.id > max ? i.id : max, 0);
        item.id = maxId + 1;
        if (!item.imagen || item.imagen.trim() === '') {
          item.imagen = 'images/placeholder.png';
        }
        if (item.disponible === undefined) {
          item.disponible = true;
        }
        this.items.push(item);
        return of(item);
      })
    );
  }

  /**
   * Cambia el estado de disponibilidad de un repuesto.
   * Envía una petición PUT al backend con el estado de stock invertido.
   * Cae de forma segura actualizándolo localmente si el servidor está offline.
   */
  toggleStock(item: PresupuestoItem): Observable<PresupuestoItem> {
    const updated = { ...item, disponible: item.disponible !== false ? false : true };
    return this.http.put<PresupuestoItem>(`${this.apiUrl}/${item.id}`, updated).pipe(
      catchError((error) => {
        console.warn('API del Backend fuera de línea al actualizar stock. Cambiando estado localmente.', error);
        const localItem = this.items.find(i => i.id === item.id);
        if (localItem) {
          localItem.disponible = localItem.disponible !== false ? false : true;
          return of(localItem);
        }
        return of(updated);
      })
    );
  }
}
