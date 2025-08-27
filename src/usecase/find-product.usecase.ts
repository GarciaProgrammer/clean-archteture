import { ProductRepositoryInterface } from "../domain/repository/product-repository.interface";

export class FindProductUseCase {
  constructor(private productRepository: ProductRepositoryInterface) {}

  async execute(id: string) {
    return await this.productRepository.find(id);
  }
}
