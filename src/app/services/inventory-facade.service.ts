import { Injectable } from '@angular/core';
import { BehaviorSubject, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';
import { InventoryService } from './inventory.service';
import { Product } from '../models/product';
import { ArticleStock, WarehouseStock } from '../models/stock';
import { InventoryItem } from '../models/inventory';

@Injectable({
  providedIn: 'root',
})
export class InventoryFacadeService {
  private inventoryItemsSubject = new BehaviorSubject<InventoryItem[]>([]);
  public inventoryItems$ = this.inventoryItemsSubject.asObservable();

  constructor(private inventoryService: InventoryService) {}

  /**
   * @description Loads inventory data by fetching products and their respective stock information
   * using the InventoryService. Once both products and stock information are retrieved,
   * the data is processed and emitted to subscribers via the inventoryItemsSubject.
   * @memberof InventoryFacadeService
   * @returns void
   */

  loadInventory(): void {
    forkJoin({
      products: this.inventoryService.getProducts(),
      stock: this.inventoryService.getStock(),
    })
      .pipe(map(({ products, stock }) => this.processData(products, stock)))
      .subscribe((items) => {
        this.inventoryItemsSubject.next(items);
      });
  }

  /**
   * @description Processes the fetched products and article stock data to generate inventory items.
   *
   * @param products Array of product data.
   * @param stock Array of article stock information.
   * @returns An array of inventory items.
   */

  public processData(
    products: Product[],
    stock: ArticleStock[]
  ): InventoryItem[] {
    let inventoryItems: InventoryItem[] = [];

    stock.forEach((article) => {
      const product = products.find(
        (p) => p.product_number === article.product_number
      );
      if (product) {
        article.stock_info.forEach((warehouse) => {
          const quantityInStock = this.calculateQuantityInStock(warehouse);
          const availableQuantity = this.calculateAvailableQuantity(warehouse);
          inventoryItems = [
            ...inventoryItems,
            {
              product_number: product.product_number,
              product_description: product.product_description,
              warehouse_number: warehouse.warehouse_number,
              quantity_in_stock: quantityInStock,
              available_quantity: availableQuantity,
            },
          ];
        });
      }
    });

    return inventoryItems;
  }

  /**
   * @description Calculates the total quantity of stock in the specified warehouse based on stock mutations.
   *
   * @param warehouse The warehouse stock information.
   * @returns The total quantity of stock in the warehouse.
   */

  calculateQuantityInStock(warehouse: WarehouseStock): number {
    return warehouse.stock_mutations
      .filter((mutation) => mutation.type === 'stock')
      .reduce((sum, mutation) => sum + Number(mutation.quantity), 0);
  }

  /**
   * @description Calculates the available quantity of stock in the specified warehouse, accounting for reservations.
   *
   * @param warehouse The warehouse stock information.
   * @returns The available quantity of stock in the warehouse.
   */

  calculateAvailableQuantity(warehouse: WarehouseStock): number {
    const stockSum = this.calculateQuantityInStock(warehouse);
    const reservationSum = warehouse.stock_mutations
      .filter((mutation) => mutation.type === 'reservation')
      .reduce((sum, mutation) => sum + Number(mutation.quantity), 0);
    return stockSum - reservationSum;
  }
}
