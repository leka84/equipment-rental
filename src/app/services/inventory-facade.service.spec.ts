import { TestBed } from '@angular/core/testing';

import { InventoryFacadeService } from './inventory-facade.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { InventoryService } from './inventory.service';
import { Product } from '../models/product';
import { ArticleStock, WarehouseStock } from '../models/stock';
import { InventoryItem } from '../models/inventory';
import { of } from 'rxjs';
import { expectedInventoryItems, mockProducts2, mockWarehouse, mockWarehouse2, mockWarehouse3, mockWarehouse4, mockWarehouse5, products, stock } from 'src/assets/test-mock-data/test-data';

describe('InventoryFacadeService', () => {
  let service: InventoryFacadeService;
  let httpMock: HttpTestingController;
  let inventoryServiceSpy: jasmine.SpyObj<InventoryService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('InventoryService', ['getProducts', 'getStock']);
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        InventoryFacadeService,
        { provide: InventoryService, useValue: spy },
      ],
    });

    service = TestBed.inject(InventoryFacadeService);
    httpMock = TestBed.inject(HttpTestingController);
    inventoryServiceSpy = TestBed.inject(InventoryService) as jasmine.SpyObj<InventoryService>;

  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('loadInventory', () => {
    it('should load inventory data and emit it via inventoryItems$', () => {

      inventoryServiceSpy.getProducts.and.returnValue(of(mockProducts2));
      inventoryServiceSpy.getStock.and.returnValue(of(stock));

      service.loadInventory();

      service.inventoryItems$.subscribe((items) => {
        expect(items).toEqual(expectedInventoryItems);
      });
    });
  });

  describe('processData', () => {
    it('should process products and stock into inventory items', () => {

      const result = service.processData(products, stock);
      expect(result).toEqual(expectedInventoryItems);
    });
  });

  describe('calculateQuantityInStock', () => {
    it('should calculate the total quantity of stock correctly', () => {
      const result = service.calculateQuantityInStock(mockWarehouse);
      expect(result).toBe(300);
    });

    it('should return 0 if there are no stock mutations of type "stock"', () => {
      const result = service.calculateQuantityInStock(mockWarehouse3);
      expect(result).toBe(0);
    });

    it('should handle an empty list of stock mutations', () => {


      const result = service.calculateQuantityInStock(mockWarehouse4);
      expect(result).toBe(0);
    });
  });

  describe('calculateAvailableQuantity', () => {
    it('should calculate the available quantity correctly', () => {
      const result = service.calculateAvailableQuantity(mockWarehouse);
      expect(result).toBe(250);
    });

    it('should return total stock when there are no reservations', () => {
      const result = service.calculateAvailableQuantity(mockWarehouse2);
      expect(result).toBe(300);
    });

    it('should return negative value if reservations exceed stock', () => {
      const result = service.calculateAvailableQuantity(mockWarehouse5);
      expect(result).toBe(-50);
    });

    it('should return 0 if there are no stock or reservation mutations', () => {
      const result = service.calculateAvailableQuantity(mockWarehouse4);
      expect(result).toBe(0);
    });
  });
});

