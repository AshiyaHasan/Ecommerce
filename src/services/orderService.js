import orders from '../data/orders';
import delay from '../utils/delay';

const orderService = {
  async create(order) {
    await delay(300);
    const id = orders.length + 1;
    const newOrder = { id, ...order };
    orders.push(newOrder);
    return newOrder;
  },
  async listForUser(userId) {
    await delay(200);
    return orders.filter(o => o.userId === userId);
  }
};

export default orderService;
