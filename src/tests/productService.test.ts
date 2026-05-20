import { validateProduct } from '../utils/validation';

describe('Validation Utils', () => {
  test('validates product correctly', () => {
    expect(validateProduct('Test Product', 10, 10)).toBe(true);
    expect(validateProduct('', 10, 10)).toBe(false);
    expect(validateProduct('Test Product', -1, 10)).toBe(false);
    expect(validateProduct('Test Product', 10, -1)).toBe(false);
  });
});