import { InventoryItem } from "src/app/models/inventory";
import { Product } from "src/app/models/product";
import { ArticleStock, WarehouseStock } from "src/app/models/stock";

export const mockStock: ArticleStock[] = [
  {
    product_number: '123',
    stock_info: [
      {
        warehouse_number: 'Warehouse1',
        stock_mutations: [
          { type: 'stock', quantity: 100 },
          { type: 'reservation', quantity: 20 },
        ],
      },
      {
        warehouse_number: 'Warehouse2',
        stock_mutations: [
          { type: 'stock', quantity: 200 },
          { type: 'reservation', quantity: 30 },
        ],
      },
    ],
  },
];

export const mockProducts: Product[] = [
  { product_number: '1', product_description: 'Product 1' },
  { product_number: '2', product_description: 'Product 2' },
];
export const products: Product[] = [
  { product_number: '123', product_description: 'Product 123' },
  { product_number: '456', product_description: 'Product 456' },
];

export const mockProducts2: Product[] = [
  { product_number: '123', product_description: 'Product 123' },
  { product_number: '456', product_description: 'Product 456' },
];

export const expectedInventoryItems: InventoryItem[] = [
  {
    product_number: '123',
    product_description: 'Product 123',
    warehouse_number: 'Warehouse1',
    quantity_in_stock: 100,
    available_quantity: 80,
  },
  {
    product_number: '123',
    product_description: 'Product 123',
    warehouse_number: 'Warehouse2',
    quantity_in_stock: 200,
    available_quantity: 170,
  },
  {
    product_number: '456',
    product_description: 'Product 456',
    warehouse_number: 'Warehouse3',
    quantity_in_stock: 150,
    available_quantity: 100,
  },
];


export const stock: ArticleStock[] = [
  {
    product_number: '123',
    stock_info: [
      {
        warehouse_number: 'Warehouse1',
        stock_mutations: [
          { type: 'stock', quantity: 100 },
          { type: 'reservation', quantity: 20 },
        ],
      },
      {
        warehouse_number: 'Warehouse2',
        stock_mutations: [
          { type: 'stock', quantity: 200 },
          { type: 'reservation', quantity: 30 },
        ],
      },
    ],
  },
  {
    product_number: '456',
    stock_info: [
      {
        warehouse_number: 'Warehouse3',
        stock_mutations: [
          { type: 'stock', quantity: 150 },
          { type: 'reservation', quantity: 50 },
        ],
      },
    ],
  },
];

export const mockWarehouse: WarehouseStock = {
  warehouse_number: 'Warehouse1',
  stock_mutations: [
    { type: 'stock', quantity: 100 },
    { type: 'stock', quantity: 200 },
    { type: 'reservation', quantity: 50 },
  ],
};

export const mockWarehouse2: WarehouseStock = {
  warehouse_number: 'Warehouse2',
  stock_mutations: [
    { type: 'stock', quantity: 100 },
    { type: 'stock', quantity: 200 },
  ],
};

export const mockWarehouse3: WarehouseStock = {
  warehouse_number: 'Warehouse2',
  stock_mutations: [
    { type: 'reservation', quantity: 50 },
    { type: 'reservation', quantity: 70 },
  ],
};

export const mockWarehouse4: WarehouseStock = {
  warehouse_number: 'Warehouse4',
  stock_mutations: [],
};

export const mockWarehouse5: WarehouseStock = {
  warehouse_number: 'Warehouse3',
  stock_mutations: [
    { type: 'stock', quantity: 100 },
    { type: 'reservation', quantity: 150 },
  ],
};
