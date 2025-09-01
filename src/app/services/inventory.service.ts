import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product';
import { ArticleStock } from '../models/stock';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private productsUrl = 'assets/mock-data/products.json';
  private stockUrl = 'assets/mock-data/stock.json';

  constructor(private http: HttpClient) {}

  /**
   * @description Retrieves a list of products from the mock data.
   *
   * @returns An observable stream of products.
   */

  getProducts(): Observable<Product[]> {
    return this.http
      .get<{ products: Product[] }>(this.productsUrl)
      .pipe(map((response) => response.products));
  }

  /**
   * @description Retrieves a list of article stock from the mock data.
   *
   * @returns An observable stream of products.
   */

  getStock(): Observable<ArticleStock[]> {
    return this.http
      .get<{ article_stock: ArticleStock[] }>(this.stockUrl)
      .pipe(map((response) => response.article_stock));
  }
}
