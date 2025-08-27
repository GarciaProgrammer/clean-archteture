import { ProductRepositoryInMemory } from "../../src/infra/repository/product-repository-in-memory";
import { FindProductUseCase } from "../../src/usecase/find-product.usecase";
import { Product } from "../../src/domain/entity/product";

describe("FindProductUseCase", () => {
  it("should find a product by id", async () => {
    const repo = new ProductRepositoryInMemory();
    const product = new Product("1", "Product 1", 10);
    await repo.create(product);
    const useCase = new FindProductUseCase(repo);
    const found = await useCase.execute("1");
    expect(found).toEqual(product);
  });
});
