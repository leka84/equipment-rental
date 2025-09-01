export interface ArticleStock {
  product_number: string;
  stock_info: WarehouseStock[];
}

export interface WarehouseStock {
  warehouse_number: string;
  stock_mutations: StockMutation[];
}

export interface StockMutation {
  type: 'stock' | 'reservation';
  quantity: number;
}
