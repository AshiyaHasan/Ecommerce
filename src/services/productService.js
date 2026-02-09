import products from '../data/products';
import delay from '../utils/delay';

const productService = {
  async list() {
    await delay(200);
    return products.slice();
  },
  async getById(id) {
    await delay(150);
    return products.find(p => p.id === Number(id)) || null;
  }
};

export default productService;
