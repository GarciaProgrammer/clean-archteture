import { ProductRepositoryInterface } from "../domain/repository/product-repository.interface";

export class ListProductUseCase {
  constructor(private productRepository: ProductRepositoryInterface) {}

  async execute() {
    return await this.productRepository.list();
  }
}
