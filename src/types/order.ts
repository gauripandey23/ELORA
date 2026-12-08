
export type OrderStatus =
  | "Order Placed"
  | "Order Confirmed"
  | "Packed"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered";

export type DeliveryDetails = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

export type Order = {
  orderId: string;
  userId: string;
  items: {
    id: number;
    name: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  deliveryDetails: DeliveryDetails;
  paymentMethod: string;
  createdAt: string;
  status: OrderStatus;
};
