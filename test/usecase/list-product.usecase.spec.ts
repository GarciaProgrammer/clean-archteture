import { ProductRepositoryInMemory } from "../../src/infra/repository/product-repository-in-memory";
import { ListProductUseCase } from "../../src/usecase/list-product.usecase";
import { Product } from "../../src/domain/entity/product";

describe("ListProductUseCase", () => {
  it("should list all products", async () => {
    const repo = new ProductRepositoryInMemory();
    await repo.create(new Product("1", "Product 1", 10));
    await repo.create(new Product("2", "Product 2", 20));
    const useCase = new ListProductUseCase(repo);
    const products = await useCase.execute();
    expect(products).toHaveLength(2);
    expect(products[0].name).toBe("Product 1");
    expect(products[1].name).toBe("Product 2");
  });
});
