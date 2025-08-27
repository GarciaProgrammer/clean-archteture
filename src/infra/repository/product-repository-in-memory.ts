import { Product } from "../../domain/entity/product";
import { ProductRepositoryInterface } from "../../domain/repository/product-repository.interface";

export class ProductRepositoryInMemory implements ProductRepositoryInterface {
  private products: Product[] = [];

  async create(product: Product): Promise<void> {
    this.products.push(product);
  }

  async find(id: string): Promise<Product | null> {
    return this.products.find((p) => p.id === id) || null;
  }

  async list(): Promise<Product[]> {
    return [...this.products];
  }

  async update(product: Product): Promise<void> {
    const index = this.products.findIndex((p) => p.id === product.id);
    if (index !== -1) {
      this.products[index] = product;
    }
  }
}
