import { Product } from "./product";

export interface InventoryItem extends Product {
  warehouse_number: string;
  quantity_in_stock: number;
  available_quantity: number;
}
