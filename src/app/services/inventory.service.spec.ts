import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { InventoryService } from './inventory.service';
import { Product } from '../models/product';
import { ArticleStock } from '../models/stock';
import { mockProducts, mockStock } from 'src/assets/test-mock-data/test-data';

describe('InventoryService', () => {
  let service: InventoryService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [InventoryService]
    });

    service = TestBed.inject(InventoryService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch products from API via GET', (done: DoneFn) => {
    service.getProducts().subscribe((products: Product[]) => {
      expect(products).toEqual(mockProducts);
      done();
    });

    const request = httpMock.expectOne(service['productsUrl']);
    expect(request.request.method).toBe('GET');
    request.flush({ products: mockProducts });
  });

  it('should fetch stock from API via GET', (done: DoneFn) => {
    service.getStock().subscribe((stock: ArticleStock[]) => {
      expect(stock).toEqual(mockStock);
      done();
    });

    const request = httpMock.expectOne(service['stockUrl']);
    expect(request.request.method).toBe('GET');
    request.flush({ article_stock: mockStock });
  });
});
