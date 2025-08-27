import { ProductRepositoryInMemory } from "../../src/infra/repository/product-repository-in-memory";
import { CreateProductUseCase } from "../../src/usecase/create-product.usecase";
import { FindProductUseCase } from "../../src/usecase/find-product.usecase";
import { ListProductUseCase } from "../../src/usecase/list-product.usecase";
import { UpdateProductUseCase } from "../../src/usecase/update-product.usecase";

describe("Product Use Cases Integration", () => {
  it("should create, find, list and update a product", async () => {
    const repo = new ProductRepositoryInMemory();
    const createUseCase = new CreateProductUseCase(repo);
    const findUseCase = new FindProductUseCase(repo);
    const listUseCase = new ListProductUseCase(repo);
    const updateUseCase = new UpdateProductUseCase(repo);

    // Create
    await createUseCase.execute({ id: "1", name: "Product 1", price: 10 });
    await createUseCase.execute({ id: "2", name: "Product 2", price: 20 });

    // Find
    const product1 = await findUseCase.execute("1");
    expect(product1).toEqual({ id: "1", name: "Product 1", price: 10 });

    // List
    const products = await listUseCase.execute();
    expect(products).toHaveLength(2);

    // Update
    await updateUseCase.execute({ id: "1", name: "Product 1 Updated", price: 99 });
    const updatedProduct = await findUseCase.execute("1");
    expect(updatedProduct).toEqual({ id: "1", name: "Product 1 Updated", price: 99 });
  });
});
