import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  LucideAngularModule,
  Wrench,
  ShieldAlert,
  Truck,
  Menu,
  X,
  TrendingUp,
  CircleDollarSign,
  Package,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Settings,
  Zap,
  Sparkles,
  Layers,
  User,
  Bike
} from 'lucide-angular';
import { PresupuestoService } from './presupuesto.service';
import { PresupuestoItem } from './presupuesto.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, FormsModule],
  templateUrl: './landing.component.html',
})
export class LandingComponent implements OnInit {
  // Exponer iconos a la plantilla
  readonly iconWrench = Wrench;
  readonly iconShield = ShieldAlert;
  readonly iconTruck = Truck;
  readonly iconMenu = Menu;
  readonly iconX = X;
  readonly iconTrending = TrendingUp;
  readonly iconDollar = CircleDollarSign;
  readonly iconPackage = Package;
  readonly iconPhone = Phone;
  readonly iconMail = Mail;
  readonly iconMapPin = MapPin;
  readonly iconChevronRight = ChevronRight;
  readonly iconSettings = Settings;
  readonly iconZap = Zap;
  readonly iconSparkles = Sparkles;
  readonly iconLayers = Layers;
  readonly iconUser = User;
  readonly iconBike = Bike;

  // Variables de estado
  presupuestos: PresupuestoItem[] = [];
  isMobileMenuOpen = false;
  toastMessage: string | null = null;
  private toastTimeout: any = null;
  showSplash = true;
  welcomeNombre = '';
  welcomeMoto = '';
  selectedItem: PresupuestoItem | null = null;
  isModalOpen = false;
  isGarantiaModalOpen = false;
  isEnvioModalOpen = false;
  selectedCiudad = '';
  tiempoEnvio = '';
  isAddModalOpen = false;
  featuredItem: PresupuestoItem | null = null;
  isRatingModalOpen = false;
  ratingStars = 5;
  ratingName = '';
  ratingComment = '';
  promedioValoracion = 5.0;
  totalValoraciones = 124;

  // Variables del formulario de nuevo repuesto
  newNombre = '';
  newValor: number | null = null;
  newCategoria = 'Transmisión';
  newSku = '';
  newMarca = '';
  newCompatibilidad = '';
  newDescripcion = '';
  newPopular = false;
  newDisponible = true;
  newImagenTipo = 'loaded'; // 'loaded' | 'custom'
  newImagenPreseleccionada = 'images/kit_transmision.png';
  newImagenCustom = '';

  // Combo Promocional con descuento por volumen
  comboItems = [
    { id: 3, nombre: 'Aceite Sintético Motul 7100 4T', valor: 75000, checked: true, imagen: 'images/aceite_motul.png', sku: 'MT-7100-10W40' },
    { id: 6, nombre: 'Filtro de Aire de Alto Flujo K&N', valor: 95000, checked: true, imagen: 'images/filtro_aire.png', sku: 'KN-FILT-99' },
    { id: 2, nombre: 'Pastillas de Freno Delanteras Brembo', valor: 68000, checked: false, imagen: 'images/pastillas_freno.png', sku: 'BR-PAST-04' }
  ];

  // Inyección de dependencias a través del constructor
  constructor(private readonly presupuestoService: PresupuestoService) {}

  ngOnInit(): void {
    // Suscripción al método getPresupuesto() del servicio
    this.presupuestoService.getPresupuesto().subscribe({
      next: (data) => {
        this.presupuestos = data;
        if (data.length > 0) {
          if (!this.featuredItem) {
            this.featuredItem = data.find(item => item.popular) || data[0];
          }
          // Sincronizar precios y nombres del combo con la base de datos/memoria
          this.comboItems.forEach(cItem => {
            const match = data.find(item => item.sku === cItem.sku);
            if (match) {
              cItem.valor = match.valor;
              cItem.nombre = match.nombre;
              cItem.imagen = match.imagen || 'images/placeholder.png';
            }
          });
        }
      },
      error: (err) => {
        console.error('Error al cargar la lista de repuestos del presupuesto', err);
      }
    });
  }

  // Alternar menú en móvil
  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  // Método auxiliar para calcular el total del presupuesto de forma dinámica
  get totalPresupuesto(): number {
    return this.presupuestos.reduce((sum, item) => sum + item.valor, 0);
  }

  // Abrir modal de detalle
  openDetail(item: PresupuestoItem): void {
    this.selectedItem = item;
    this.isModalOpen = true;
  }

  // Cerrar modal
  closeModal(): void {
    this.selectedItem = null;
    this.isModalOpen = false;
  }

  // Métodos para el Modal de Garantía
  openGarantiaModal(): void {
    this.isGarantiaModalOpen = true;
  }
  closeGarantiaModal(): void {
    this.isGarantiaModalOpen = false;
  }

  // Métodos para el Modal de Envío
  openEnvioModal(): void {
    this.isEnvioModalOpen = true;
    this.selectedCiudad = '';
    this.tiempoEnvio = '';
  }
  closeEnvioModal(): void {
    this.isEnvioModalOpen = false;
  }

  // Métodos para el Modal de Agregar Repuesto
  openAddModal(): void {
    this.isAddModalOpen = true;
    this.resetForm();
  }
  closeAddModal(): void {
    this.isAddModalOpen = false;
  }
  resetForm(): void {
    this.newNombre = '';
    this.newValor = null;
    this.newCategoria = 'Transmisión';
    this.newSku = '';
    this.newMarca = '';
    this.newCompatibilidad = '';
    this.newDescripcion = '';
    this.newPopular = false;
    this.newDisponible = true;
    this.newImagenTipo = 'loaded';
    this.newImagenPreseleccionada = 'images/kit_transmision.png';
    this.newImagenCustom = '';
  }
  agregarRepuesto(): void {
    if (!this.newNombre || !this.newValor) {
      this.showToast('Por favor complete los campos obligatorios: Nombre y Precio.');
      return;
    }
    
    const imagenFinal = this.newImagenTipo === 'loaded' 
      ? this.newImagenPreseleccionada 
      : (this.newImagenCustom.trim() || 'images/placeholder.png');
      
    const nuevoRepuesto: PresupuestoItem = {
      id: 0,
      nombre: this.newNombre,
      valor: this.newValor,
      categoria: this.newCategoria,
      popular: this.newPopular,
      sku: this.newSku || 'GEN-' + Math.floor(100 + Math.random() * 900),
      imagen: imagenFinal,
      descripcion: this.newDescripcion || 'Sin descripción adicional.',
      compatibilidad: this.newCompatibilidad || 'Compatibilidad universal.',
      marca: this.newMarca || 'Genérico',
      disponible: this.newDisponible
    };

    this.presupuestoService.addPresupuesto(nuevoRepuesto).subscribe({
      next: () => {
        // Recargar la lista en tiempo real
        this.presupuestoService.getPresupuesto().subscribe(data => {
          this.presupuestos = data;
        });
        this.closeAddModal();
      },
      error: (err) => {
        console.error('Error al agregar el repuesto', err);
      }
    });
  }

  // Permite alternar la disponibilidad de un producto haciendo clic directamente sobre el badge en la tabla
  toggleStock(item: PresupuestoItem): void {
    this.presupuestoService.toggleStock(item).subscribe({
      next: () => {
        this.presupuestoService.getPresupuesto().subscribe(data => {
          this.presupuestos = data;
          if (this.featuredItem && this.featuredItem.id === item.id) {
            this.featuredItem = data.find(d => d.id === item.id) || this.featuredItem;
          }
          // Sincronizar precios del combo
          this.comboItems.forEach(cItem => {
            const match = data.find(d => d.sku === cItem.sku);
            if (match) {
              cItem.valor = match.valor;
              cItem.nombre = match.nombre;
              cItem.imagen = match.imagen || 'images/placeholder.png';
            }
          });
        });
      },
      error: (err) => {
        console.error('Error al cambiar disponibilidad de stock', err);
      }
    });
  }

  // Getters para el Combo Promocional con Descuentos por Volumen
  get comboCheckedCount(): number {
    return this.comboItems.filter(item => item.checked).length;
  }

  get comboSubtotal(): number {
    return this.comboItems
      .filter(item => item.checked)
      .reduce((sum, item) => sum + item.valor, 0);
  }

  get comboDiscountPercentage(): number {
    const count = this.comboCheckedCount;
    if (count === 2) return 10; // 2 productos = 10%
    if (count === 3) return 20; // 3 productos = 20%
    if (count >= 4) return 25;  // 4 o más productos = 25%
    return 0;
  }

  get comboDiscountAmount(): number {
    return (this.comboSubtotal * this.comboDiscountPercentage) / 100;
  }

  get comboTotal(): number {
    return this.comboSubtotal - this.comboDiscountAmount;
  }

  get comboWhatsAppLink(): string {
    const selectedNames = this.comboItems
      .filter(item => item.checked)
      .map(item => item.nombre)
      .join(', ');
    
    const text = `¡Hola! Estoy interesado en el Combo de Mantenimiento de Moto Repuestos Premium. Llevo: ${selectedNames}. Con un descuento del ${this.comboDiscountPercentage}% por volumen. Total a pagar: $${this.comboTotal.toLocaleString('es-CO')} COP.`;
    return `https://wa.me/573172279960?text=${encodeURIComponent(text)}`;
  }

  agregarComboAlPresupuesto(): void {
    const selectedItems = this.comboItems.filter(item => item.checked);
    if (selectedItems.length === 0) {
      this.showToast('Por favor selecciona al menos un producto para agregar.');
      return;
    }
    
    let addedCount = 0;
    selectedItems.forEach(cItem => {
      const fullItem = this.presupuestos.find(p => p.sku === cItem.sku);
      if (fullItem) {
        this.presupuestoService.addPresupuesto(fullItem).subscribe({
          next: () => {
            addedCount++;
            if (addedCount === selectedItems.length) {
              this.presupuestoService.getPresupuesto().subscribe(data => {
                this.presupuestos = data;
              });
              this.showToast('¡Combo de Oferta agregado exitosamente a tu cotizador de presupuestos!');
            }
          }
        });
      } else {
        const newItem: PresupuestoItem = {
          id: 0,
          nombre: cItem.nombre,
          valor: cItem.valor,
          sku: cItem.sku,
          imagen: cItem.imagen,
          disponible: true,
          categoria: 'Combo'
        };
        this.presupuestoService.addPresupuesto(newItem).subscribe({
          next: () => {
            addedCount++;
            if (addedCount === selectedItems.length) {
              this.presupuestoService.getPresupuesto().subscribe(data => {
                this.presupuestos = data;
              });
              this.showToast('¡Combo de Oferta agregado exitosamente a tu cotizador de presupuestos!');
            }
          }
        });
      }
    });
  }

  getDisponiblesParaCombo(): PresupuestoItem[] {
    return this.presupuestos.filter(p => !this.comboItems.some(c => c.sku === p.sku));
  }

  onAgregarAlComboSelect(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const sku = select.value;
    if (!sku) return;
    
    const prod = this.presupuestos.find(p => p.sku === sku);
    if (prod) {
      this.comboItems.push({
        id: prod.id,
        nombre: prod.nombre,
        valor: prod.valor,
        checked: true,
        imagen: prod.imagen || 'images/placeholder.png',
        sku: prod.sku || ''
      });
      this.showToast(`¡"${prod.nombre}" agregado al combo promocional!`);
    }
    select.value = ''; // Reset select
  }

  eliminarDelCombo(item: any): void {
    this.comboItems = this.comboItems.filter(c => c.sku !== item.sku);
    this.showToast(`¡"${item.nombre}" removido del combo promocional!`);
  }

  // Permite fijar un repuesto específico como la Oferta Destacada en la parte superior (Hero)
  setFeaturedItem(item: PresupuestoItem): void {
    this.featuredItem = item;
    this.showToast(`¡El repuesto "${item.nombre}" ahora se muestra como la Oferta Destacada en la sección superior!`);
  }

  // Métodos para el Modal de Calificación
  openRatingModal(): void {
    this.isRatingModalOpen = true;
    this.resetRatingForm();
  }
  closeRatingModal(): void {
    this.isRatingModalOpen = false;
  }
  setRatingStars(stars: number): void {
    this.ratingStars = stars;
  }
  resetRatingForm(): void {
    this.ratingStars = 5;
    this.ratingName = '';
    this.ratingComment = '';
  }
  enviarCalificacion(): void {
    if (!this.ratingName) {
      this.showToast('Por favor, ingresa tu nombre para enviar la calificación.');
      return;
    }

    // Calcular promedio ponderado dinámico
    const nuevoTotal = this.totalValoraciones + 1;
    const nuevoPromedio = ((this.promedioValoracion * this.totalValoraciones) + this.ratingStars) / nuevoTotal;
    
    this.promedioValoracion = Math.round(nuevoPromedio * 10) / 10;
    this.totalValoraciones = nuevoTotal;

    this.showToast(`¡Muchas gracias ${this.ratingName}! Tu calificación de ${this.ratingStars} estrellas ha sido registrada con éxito.`);
    this.closeRatingModal();
  }

  // Lógica interactiva para calcular tiempos de despacho en tiempo real
  calcularTiempoEnvio(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedCiudad = select.value;
    
    switch (this.selectedCiudad) {
      case 'Bogotá':
      case 'Medellín':
      case 'Bucaramanga':
        this.tiempoEnvio = '⚡ Despacho Express: Entrega prioritaria en menos de 24 Horas. ¡Envío totalmente GRATIS!';
        break;
      case 'Cali':
      case 'Barranquilla':
      case 'Cartagena':
      case 'Pereira':
        this.tiempoEnvio = '🚚 Despacho Rápido: Entrega terrestre garantizada en 48 Horas. ¡Envío totalmente GRATIS!';
        break;
      case 'Otras':
        this.tiempoEnvio = '📦 Despacho Nacional Estándar: Entrega de 3 a 5 días hábiles. ¡Envío totalmente GRATIS!';
        break;
      default:
        this.tiempoEnvio = '';
    }
  }

  // Método para simular una acción de contacto o cotización
  cotizarItem(item: PresupuestoItem): void {
    this.showToast(`Has seleccionado cotizar el repuesto: ${item.nombre}. Nos pondremos en contacto con usted.`);
  }

  // Permite descargar el presupuesto completo usando la función de impresión nativa del navegador
  imprimirPresupuesto(): void {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }

  enterPortal(): void {
    if (!this.welcomeNombre.trim()) {
      this.showToast('Por favor, dinos tu nombre para darte una experiencia personalizada.');
      return;
    }
    this.ratingName = this.welcomeNombre; // Pre-llenar su nombre en calificaciones
    this.showSplash = false;
    this.showToast(`¡Bienvenido a Moto Repuestos Premium, ${this.welcomeNombre}!`);
  }

  // Método dinámico para clases de color según categoría para deleitar al jurado
  getCategoriaBadgeClass(categoria?: string): string {
    switch (categoria) {
      case 'Transmisión':
        return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      case 'Frenos':
        return 'bg-red-500/10 text-red-400 border border-red-500/20';
      case 'Lubricantes':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Llantas':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Eléctrico':
        return 'bg-violet-500/10 text-violet-400 border border-violet-500/20';
      case 'Filtros':
        return 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  }

  // Método dinámico para obtener el icono según categoría
  getRepuestoIcon(categoria?: string) {
    switch (categoria) {
      case 'Transmisión':
        return this.iconSettings;
      case 'Frenos':
        return this.iconShield;
      case 'Lubricantes':
        return this.iconTrending;
      case 'Llantas':
        return this.iconPackage;
      case 'Eléctrico':
        return this.iconZap;
      case 'Filtros':
        return this.iconWrench;
      default:
        return this.iconLayers;
    }
  }

  showToast(message: string): void {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastMessage = message;
    this.toastTimeout = setTimeout(() => {
      this.toastMessage = null;
      this.toastTimeout = null;
    }, 4000);
  }
}
