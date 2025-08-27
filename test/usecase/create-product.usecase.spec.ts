import { ProductRepositoryInMemory } from "../../src/infra/repository/product-repository-in-memory";
import { CreateProductUseCase } from "../../src/usecase/create-product.usecase";

describe("CreateProductUseCase", () => {
  it("should create a product", async () => {
    const repo = new ProductRepositoryInMemory();
    const useCase = new CreateProductUseCase(repo);
    await useCase.execute({ id: "1", name: "Product 1", price: 10 });
    const product = await repo.find("1");
    expect(product).toEqual({ id: "1", name: "Product 1", price: 10 });
  });
});
