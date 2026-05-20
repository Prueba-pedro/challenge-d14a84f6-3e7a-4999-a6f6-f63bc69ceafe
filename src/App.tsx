import React, { FC } from 'react';
import { useProductContext } from '../contexts/ProductContext';
import { ProductService } from '../services/productService';
import { validateProduct } from '../utils/validation';

type ProductCatalogProps = {};

export const ProductCatalog: FC<ProductCatalogProps> = () => {
  const { products, addProduct } = useProductContext();
  const [newProduct, setNewProduct] = React.useState<string>("");
  const [newPrice, setNewPrice] = React.useState<number>(0);
  const [newStock, setNewStock] = React.useState<number>(0);
  const [newCategory, setNewCategory] = React.useState<string>("");

  const handleAddProduct = () => {
    if (validateProduct(newProduct, newPrice, newStock)) {
      addProduct({
        name: newProduct,
        price: newPrice,
        stock: newStock,
        category: newCategory,
      });
      setNewProduct("");
      setNewPrice(0);
      setNewStock(0);
      setNewCategory("");
    }
  };

  return (
    <div>
      <h1>Product Catalog</h1>
      <input
        type="text"
        value={newProduct}
        onChange={(e) => setNewProduct(e.target.value)}
        placeholder="Product Name"
      />
      <input
        type="number"
        value={newPrice}
        onChange={(e) => setNewPrice(Number(e.target.value))}
        placeholder="Product Price"
      />
      <input
        type="number"
        value={newStock}
        onChange={(e) => setNewStock(Number(e.target.value))}
        placeholder="Product Stock"
      />
      <input
        type="text"
        value={newCategory}
        onChange={(e) => setNewCategory(e.target.value)}
        placeholder="Product Category"
      />
      <button onClick={handleAddProduct}>Add Product</button>
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name} - ${product.price} - Stock: {product.stock} - Category: {product.category}
          </li>
        ))}
      </ul>
    </div>
  );
};