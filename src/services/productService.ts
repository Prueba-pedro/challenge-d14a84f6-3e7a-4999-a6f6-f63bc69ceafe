export const validateProduct = (name: string, price: number, stock: number): boolean => {
  if (name === '' || price <= 0 || stock < 0) {
    return false;
  }
  return true;
};