import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('ProductCatalog Component', () => {
  test('renders ProductCatalog component', () => {
    render(<App />);
    const linkElement = screen.getByText(/Product Catalog/i);
    expect(linkElement).toBeInTheDocument();
  });

  test('adds a product to the catalog', () => {
    render(<App />);
    const nameInput = screen.getByPlaceholderText('Product Name');
    const priceInput = screen.getByPlaceholderText('Product Price');
    const stockInput = screen.getByPlaceholderText('Product Stock');
    const categoryInput = screen.getByPlaceholderText('Product Category');
    const addButton = screen.getByText('Add Product');

    fireEvent.change(nameInput, { target: { value: 'Test Product' } });
    fireEvent.change(priceInput, { target: { value: 10 } });
    fireEvent.change(stockInput, { target: { value: 10 } });
    fireEvent.change(categoryInput, { target: { value: 'Test Category' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  test('does not add a product with invalid data', () => {
    render(<App />);
    const nameInput = screen.getByPlaceholderText('Product Name');
    const priceInput = screen.getByPlaceholderText('Product Price');
    const stockInput = screen.getByPlaceholderText('Product Stock');
    const addButton = screen.getByText('Add Product');

    fireEvent.change(nameInput, { target: { value: '' } });
    fireEvent.change(priceInput, { target: { value: -1 } });
    fireEvent.change(stockInput, { target: { value: -1 } });
    fireEvent.click(addButton);

    expect(screen.queryByText('Test Product')).not.toBeInTheDocument();
  });
});