import React, { createContext, useState } from 'react';

export const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const pushOrder = order => setOrders(o => [...o, order]);
  return (
    <OrderContext.Provider value={{ orders, pushOrder }}>
      {children}
    </OrderContext.Provider>
  );
}
