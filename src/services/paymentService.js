import payments from '../data/payments';
import delay from '../utils/delay';

const paymentService = {
  async process(payment) {
    await delay(400);
    const id = payments.length + 1;
    const result = { id, status: 'success', ...payment };
    payments.push(result);
    return result;
  }
};

export default paymentService;
