export interface Product {
  productId: number;
  name: string;
  description: string;
  category: string;
  brand: string;
  price: number;
  availableQuantity: number;
  image?: string;
}

export interface User {
  emailId: string;
  name: string;
  phoneNumber: string;
  address: string;
  password?: string;
}

export interface CartItem {
  cartProductId: number;
  product: Product;
  quantity: number;
}

export interface Card {
  cardId: number;
  cardType: 'Credit' | 'Debit';
  cardNumber: string;
  nameOnCard: string;
  cvv: number | null;
  expiryDate: string;
  customerEmailId: string;
  hashCvv?: string;
}

export interface OrderProduct {
  orderedProductId: number;
  product: Product;
  quantity: number;
}

export interface Order {
  orderId: number;
  customerEmailId: string;
  dateOfOrder: string;
  totalPrice: number;
  orderStatus: string;
  discount: number;
  paymentThrough: string;
  dateOfDelivery: string;
  deliveryAddress: string;
  orderedProducts: OrderProduct[];
}

export interface ApiConfigState {
  mode: 'simulator' | 'live';
  baseUrl: string;
}
