import { users } from '../data/users';
import delay from '../utils/delay';

const userService = {
  // Accepts email and optional password. Returns user or null on bad credentials.
  async login(email, password) {
    await delay(300);
    const user = users.find(u => u.email === email) || null;
    if (!user) return null;
    if (password && user.password !== password) return null;
    const { password: _p, ...safe } = user;
    return { ...safe };
  },
  async getUser(id) {
    await delay(200);
    return users.find(u => u.id === id) || null;
  }
};

export default userService;
