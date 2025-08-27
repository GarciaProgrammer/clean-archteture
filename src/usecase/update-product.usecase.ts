import { Product } from "../domain/entity/product";
import { ProductRepositoryInterface } from "../domain/repository/product-repository.interface";

export class UpdateProductUseCase {
  constructor(private productRepository: ProductRepositoryInterface) {}

  async execute(input: { id: string; name: string; price: number }): Promise<void> {
    const product = new Product(input.id, input.name, input.price);
    await this.productRepository.update(product);
  }
}
