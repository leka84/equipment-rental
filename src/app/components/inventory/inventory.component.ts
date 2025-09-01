import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { InventoryItem } from 'src/app/models/inventory';
import { InventoryFacadeService } from 'src/app/services/inventory-facade.service';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss'],
})
export class InventoryComponent implements OnInit {

  /**
   * @discription * An observable stream of inventory items.
   * @type Observable<InventoryItem[]> | undefined
   */

  public inventoryItems$?: Observable<InventoryItem[]>;

  constructor(private inventoryFacade: InventoryFacadeService) {}

  /**
   * @discription Lifecycle hook that is called after Angular has initialized all data-bound properties of a directive.
   * Initializes the component by subscribing to the inventoryItems$ observable from the inventoryFacade
   * to update the inventory items displayed in the component. Additionally, triggers the loading of
   * inventory data by calling the loadInventory() method of the inventoryFacade.
   *
   * @returns void
   */

  ngOnInit(): void {
    this.inventoryItems$ = this.inventoryFacade.inventoryItems$;
    this.inventoryFacade.loadInventory();
  }
}
