import axios from 'axios';

export const productService = {
  async getProductDetails(productId: string) {
    try {
      const response = await axios.get(`https://api.example.com/products/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product details:', error);
      throw error;
    }
  },
};