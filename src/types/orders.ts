export type OrderItem = {
  _id: string;
  product: {
    title: string;
    imageCover: string;
    brand: { name: string };
  };
  price: number;
  count: number;
};

export type Order = {
  _id: string;
  isPaid: boolean;
  isDelivered: boolean;
  paymentMethodType: string;
  totalOrderPrice: number;
  createdAt: string;
  cartItems: OrderItem[];
};
