import { Product } from "../entity/product";

export interface ProductRepositoryInterface {
  create(product: Product): Promise<void>;
  find(id: string): Promise<Product | null>;
  list(): Promise<Product[]>;
  update(product: Product): Promise<void>;
}
