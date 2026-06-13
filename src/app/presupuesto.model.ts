export interface BudgetItem {
  id: number;
  nombre: string;
  valor: number;
  categoria?: string;
  popular?: boolean;
  sku?: string;
  imagen?: string;
  descripcion?: string;
  compatibilidad?: string;
  marca?: string;
  disponible?: boolean;
}

// Alias para mantener consistencia con los requerimientos del servicio
export type PresupuestoItem = BudgetItem;
