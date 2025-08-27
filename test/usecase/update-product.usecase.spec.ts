import { ProductRepositoryInMemory } from "../../src/infra/repository/product-repository-in-memory";
import { UpdateProductUseCase } from "../../src/usecase/update-product.usecase";
import { Product } from "../../src/domain/entity/product";

describe("UpdateProductUseCase", () => {
  it("should update a product", async () => {
    const repo = new ProductRepositoryInMemory();
    await repo.create(new Product("1", "Product 1", 10));
    const useCase = new UpdateProductUseCase(repo);
    await useCase.execute({ id: "1", name: "Product Updated", price: 99 });
    const updated = await repo.find("1");
    expect(updated?.name).toBe("Product Updated");
    expect(updated?.price).toBe(99);
  });
});
