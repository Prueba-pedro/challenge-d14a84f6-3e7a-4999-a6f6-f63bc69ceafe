import { productService } from '../services/productService';
import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('ProductService', () => {
  test('fetches product details', async () => {
    render(<App />);
    const productId = '1';
    const productDetails = await productService.getProductDetails(productId);
    expect(productDetails).toBeDefined();
  });

  test('handles errors when fetching product details', async () => {
    render(<App />);
    const productId = 'non-existent';
    await expect(productService.getProductDetails(productId)).rejects.toThrow();
  });
});