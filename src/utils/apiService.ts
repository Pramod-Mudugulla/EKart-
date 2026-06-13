import { Product, User, CartItem, Card, Order, ApiConfigState } from '../types';
import { INITIAL_PRODUCTS } from '../data';

const CONFIG_KEY = 'ekart_api_config';
const USER_KEY = 'ekart_current_user';
const SIM_PRODUCTS_KEY = 'ekart_sim_products';
const SIM_CARTS_KEY = 'ekart_sim_carts';
const SIM_CARDS_KEY = 'ekart_sim_cards';
const SIM_ORDERS_KEY = 'ekart_sim_orders';
const SIM_REGISTERED_USERS_KEY = 'ekart_sim_users';

export function getApiConfig(): ApiConfigState {
  try {
    const stored = localStorage.getItem(CONFIG_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {}
  return { mode: 'simulator', baseUrl: '' };
}

export function saveApiConfig(config: ApiConfigState) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

// Ensure pre-seeded database items in localStorage
function initSimData() {
  if (!localStorage.getItem(SIM_PRODUCTS_KEY)) {
    localStorage.setItem(SIM_PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
  }
  if (!localStorage.getItem(SIM_REGISTERED_USERS_KEY)) {
    // Initial user account for instant login exploration
    const defaultUser: User = {
      emailId: 'pramodmudugulla@gmail.com',
      name: 'Pramod Mudugulla',
      phoneNumber: '9876543210',
      address: '123, civil lines, Delhi',
      password: 'Password123!'
    };
    localStorage.setItem(SIM_REGISTERED_USERS_KEY, JSON.stringify([defaultUser]));
  }
}
initSimData();

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const apiService = {
  // --- USER SERVICE ---
  async login(emailId: string, password: string): Promise<User> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(550);
      const users: User[] = JSON.parse(localStorage.getItem(SIM_REGISTERED_USERS_KEY) || '[]');
      const found = users.find(u => u.emailId.toLowerCase() === emailId.toLowerCase() && u.password === password);
      if (!found) {
        throw new Error('No customer found with the email id / invalid data');
      }
      return { emailId: found.emailId, name: found.name, phoneNumber: found.phoneNumber, address: found.address };
    } else {
      const url = `${config.baseUrl}/customer-api/login`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailId, password }),
      });
      if (!response.ok) {
        throw new Error('No customer found with the email id / invalid data');
      }
      return await response.json();
    }
  },

  async register(user: User): Promise<string> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(600);
      const users: User[] = JSON.parse(localStorage.getItem(SIM_REGISTERED_USERS_KEY) || '[]');
      const alreadyExists = users.some(u => u.emailId.toLowerCase() === user.emailId.toLowerCase());
      if (alreadyExists) {
        throw new Error('The email id is already in use. Please try with a new email id / invalid data');
      }
      users.push(user);
      localStorage.setItem(SIM_REGISTERED_USERS_KEY, JSON.stringify(users));
      return `You are successfully registered as customer with Email Id: ${user.emailId}`;
    } else {
      const url = `${config.baseUrl}/customer-api/register`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emailId: user.emailId,
          name: user.name,
          password: user.password,
          newPassword: user.password, // supporting both parameters indicated in the screenshot request schema
          phoneNumber: user.phoneNumber,
          address: user.address
        }),
      });
      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'The email id is already in use. Please try with a new email id / invalid data');
      }
      return await response.text();
    }
  },

  // --- PRODUCT SERVICE ---
  async getAllProducts(): Promise<Product[]> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(400);
      return JSON.parse(localStorage.getItem(SIM_PRODUCTS_KEY) || '[]');
    } else {
      const url = `${config.baseUrl}/product-api/products`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Unsuccessful search parameters or backend error');
      }
      return await response.json();
    }
  },

  async getSpecificProduct(productId: number): Promise<Product> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(300);
      const products: Product[] = JSON.parse(localStorage.getItem(SIM_PRODUCTS_KEY) || '[]');
      const found = products.find(p => p.productId === productId);
      if (!found) throw new Error('Sorry product is not available');
      return found;
    } else {
      const url = `${config.baseUrl}/product-api/product/${productId}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Sorry product is not available');
      return await response.json();
    }
  },

  // --- CART SERVICE ---
  async getCartProducts(emailId: string): Promise<CartItem[]> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(300);
      const allCarts = JSON.parse(localStorage.getItem(SIM_CARTS_KEY) || '{}');
      return allCarts[emailId] || [];
    } else {
      const url = `${config.baseUrl}/cart-api/customer/${emailId}/products`;
      const response = await fetch(url);
      if (!response.ok) {
        // Return empty if 400 'No products are available' represents empty cart rather than actual hard failure
        return [];
      }
      return await response.json();
    }
  },

  async addProductToCart(emailId: string, productId: number, quantity: number): Promise<string> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(450);
      const allCarts = JSON.parse(localStorage.getItem(SIM_CARTS_KEY) || '{}');
      const userCart: CartItem[] = allCarts[emailId] || [];
      const products: Product[] = JSON.parse(localStorage.getItem(SIM_PRODUCTS_KEY) || '[]');
      const product = products.find(p => p.productId === productId);
      if (!product) throw new Error('Invalid product data');

      const existingIndex = userCart.findIndex(item => item.product.productId === productId);
      if (existingIndex !== -1) {
        // According to user story: "Verify if already present. We should get a message that the product is already added"
        throw new Error('Already added to Cart. Go to cart for modifying your selection.');
      } else {
        const cartItem: CartItem = {
          cartProductId: Math.floor(Math.random() * 100000),
          product,
          quantity
        };
        userCart.push(cartItem);
      }
      allCarts[emailId] = userCart;
      localStorage.setItem(SIM_CARTS_KEY, JSON.stringify(allCarts));
      return `The products are successfully added to the cart having cartId : ${Math.floor(Math.random() * 9000 + 1000)}`;
    } else {
      // POST: /products with JSON Payload
      const url = `${config.baseUrl}/cart-api/products`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerEmailId: emailId,
          cartProducts: [
            {
              product: { productId },
              quantity
            }
          ]
        })
      });
      if (!response.ok) {
        throw new Error('Already added to Cart. Go to cart for modifying your selection.');
      }
      return await response.text();
    }
  },

  async updateQuantity(emailId: string, productId: number, quantity: number): Promise<string> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(300);
      const allCarts = JSON.parse(localStorage.getItem(SIM_CARTS_KEY) || '{}');
      const userCart: CartItem[] = allCarts[emailId] || [];
      const item = userCart.find(i => i.product.productId === productId);
      if (!item) throw new Error('Product not found in cart');
      item.quantity = quantity;
      allCarts[emailId] = userCart;
      localStorage.setItem(SIM_CARTS_KEY, JSON.stringify(allCarts));
      return 'Quantity updated successfully';
    } else {
      const url = `${config.baseUrl}/cart-api/customer/${emailId}/product/${productId}`;
      const response = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quantity)
      });
      if (!response.ok) throw new Error('Could not update quantity');
      return await response.text();
    }
  },

  async deleteProductFromCart(emailId: string, productId: number): Promise<string> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(350);
      const allCarts = JSON.parse(localStorage.getItem(SIM_CARTS_KEY) || '{}');
      let userCart: CartItem[] = allCarts[emailId] || [];
      userCart = userCart.filter(item => item.product.productId !== productId);
      allCarts[emailId] = userCart;
      localStorage.setItem(SIM_CARTS_KEY, JSON.stringify(allCarts));
      return 'Your item has been removed from cart';
    } else {
      const url = `${config.baseUrl}/cart-api/customer/${emailId}/product/${productId}`;
      const response = await fetch(url, { method: 'DELETE' });
      if (!response.ok) throw new Error('Could not delete product');
      return await response.text();
    }
  },

  // --- CARDS & PAYMENT SERVICE ---
  async addCard(card: Omit<Card, 'cardId'>): Promise<string> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(500);
      const allCards: Card[] = JSON.parse(localStorage.getItem(SIM_CARDS_KEY) || '[]');
      const cardId = Math.floor(Math.random() * 900000) + 100000;
      const newCard: Card = { ...card, cardId };
      allCards.push(newCard);
      localStorage.setItem(SIM_CARDS_KEY, JSON.stringify(allCards));
      return `The card has been successfully added, with card ID: ${cardId}`;
    } else {
      const url = `${config.baseUrl}/payment-api/customer/${card.customerEmailId}/cards`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardType: card.cardType,
          cardNumber: card.cardNumber,
          nameOnCard: card.nameOnCard,
          cvv: card.cvv,
          expiryDate: card.expiryDate,
          customerEmailId: card.customerEmailId
        })
      });
      if (!response.ok) {
        throw new Error('No customer found with the email id / invalid data');
      }
      return await response.text();
    }
  },

  async getCards(emailId: string, cardType: 'Credit' | 'Debit'): Promise<Card[]> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(300);
      const allCards: Card[] = JSON.parse(localStorage.getItem(SIM_CARDS_KEY) || '[]');
      return allCards.filter(c => c.customerEmailId === emailId && c.cardType === cardType);
    } else {
      const url = `${config.baseUrl}/payment-api/customer/${emailId}/card-type/${cardType}`;
      const response = await fetch(url);
      if (!response.ok) return [];
      return await response.json();
    }
  },

  // --- ORDER SERVICE ---
  async placeDraftOrder(emailId: string, deliveryAddress: string, paymentThrough: 'DEBIT_CARD' | 'CREDIT_CARD'): Promise<number> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(600);
      const orderId = Math.floor(Math.random() * 10000) + 90000;
      return orderId;
    } else {
      // POST to place order
      const url = `${config.baseUrl}/order-api/place-order`;
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 3); // 3 days in the future
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerEmailId: emailId,
          dateOfDelivery: deliveryDate.toISOString(),
          paymentThrough: paymentThrough
        })
      });
      if (!response.ok) {
        throw new Error('Invalid order placement state or cart is empty');
      }
      const responseText = await response.text();
      // Parse Order ID from text "Order is successfully placed with order id : 90007"
      const match = responseText.match(/order id\s*:\s*(\d+)/i);
      if (match && match[1]) {
        return parseInt(match[1]);
      }
      throw new Error('Could not parse Order ID from backend reply: ' + responseText);
    }
  },

  // --- MAKE PAYMENT API ---
  // The vital requirement: "API Integration Requirement for Checkout: When handling the order workflow, the frontend must execute a call to the /customer/{customerEmailId}/order/{orderId} API."
  // Base URL is /payment-api
  async makePayment(emailId: string, orderId: number, cardId: number, cvv: number, amount: number, cardType: 'Credit' | 'Debit'): Promise<string> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(1200); // realistic payment gateway delay
      
      // Let developer test failure flows optionally
      const failMarker = localStorage.getItem('ekart_simulate_payment_fail');
      if (failMarker === 'true') {
        throw new Error('No customer found with the email id / Order not found / The transaction already executed for given order id / Are you sure you want to pay for order which doesn’t belongs to you? / invalid data');
      }

      // Save order into simulation orders
      const allCarts = JSON.parse(localStorage.getItem(SIM_CARTS_KEY) || '{}');
      const userCart: CartItem[] = allCarts[emailId] || [];
      
      if (userCart.length === 0) {
        throw new Error('Your cart is empty. No transaction can be completed.');
      }

      const discountPercentage = cardType === 'Credit' ? 10 : 5;
      const discountAmount = (amount * discountPercentage) / 100;
      const finalPrice = amount - discountAmount;

      const orderProducts = userCart.map((item, idx) => ({
        orderedProductId: Math.floor(Math.random() * 100000) + 10000,
        product: item.product,
        quantity: item.quantity
      }));

      const newOrder: Order = {
        orderId,
        customerEmailId: emailId,
        dateOfOrder: new Date().toISOString(),
        totalPrice: finalPrice,
        orderStatus: 'SUCCESS',
        discount: discountAmount,
        paymentThrough: cardType === 'Credit' ? 'CREDIT_CARD' : 'DEBIT_CARD',
        dateOfDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        deliveryAddress: '123, civil lines, Delhi', // default profile address
        orderedProducts: orderProducts
      };

      const allOrders: Order[] = JSON.parse(localStorage.getItem(SIM_ORDERS_KEY) || '[]');
      allOrders.unshift(newOrder); // Add to head
      localStorage.setItem(SIM_ORDERS_KEY, JSON.stringify(allOrders));

      // Clear Cart!
      allCarts[emailId] = [];
      localStorage.setItem(SIM_CARTS_KEY, JSON.stringify(allCarts));

      return `We have received the payment of - Rs. ${finalPrice.toFixed(2)} for Order id ${orderId}`;
    } else {
      // POST to payment microservice
      // The path requested in the prompt: /customer/{customerEmailId}/order/{orderId}
      // Note: The payment microservice documentation indicates base URL /payment-api
      // We will make a POST to /payment-api/customer/{customerEmailId}/order/{orderId}
      // To ensure peak resilience, we will call this URL:
      const url = `${config.baseUrl}/payment-api/customer/${emailId}/order/${orderId}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          cardId: cardId,
          cvv: cvv
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'No customer found with the email id / Order not found / The transaction already executed for given order id / Are you sure you want to pay for order which doesn’t belongs to you? / invalid data');
      }

      return await response.text();
    }
  },

  async getOrders(emailId: string): Promise<Order[]> {
    const config = getApiConfig();
    if (config.mode === 'simulator') {
      await delay(400);
      const allOrders: Order[] = JSON.parse(localStorage.getItem(SIM_ORDERS_KEY) || '[]');
      return allOrders.filter(o => o.customerEmailId === emailId);
    } else {
      const url = `${config.baseUrl}/order-api/customer/${emailId}/orders`;
      const response = await fetch(url);
      if (!response.ok) return [];
      return await response.json();
    }
  }
};
