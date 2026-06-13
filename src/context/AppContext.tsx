import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, User, CartItem, Card, Order, ApiConfigState } from '../types';
import { apiService, getApiConfig, saveApiConfig } from '../utils/apiService';

interface AppContextType {
  user: User | null;
  cart: CartItem[];
  cards: Card[];
  orders: Order[];
  view: string;
  selectedProduct: Product | null;
  activeOrderId: number | null;
  apiConfig: ApiConfigState;
  loading: boolean;
  message: { text: string; type: 'success' | 'error' } | null;
  paymentError: string | null;
  successPaymentDetails: { amount: number; orderId: number } | null;
  
  setView: (view: string) => void;
  setSelectedProduct: (product: Product | null) => void;
  setApiConfig: (config: ApiConfigState) => void;
  setPaymentError: (err: string | null) => void;
  setSuccessPaymentDetails: (details: { amount: number; orderId: number } | null) => void;
  setActiveOrderId: (id: number | null) => void;
  showToast: (text: string, type?: 'success' | 'error') => void;
  clearToast: () => void;
  
  login: (emailId: string, password: string) => Promise<User>;
  register: (user: User) => Promise<string>;
  logout: () => void;
  refreshCart: () => Promise<void>;
  addToCart: (productId: number, quantity: number) => Promise<void>;
  updateCartQty: (productId: number, quantity: number) => Promise<void>;
  deleteCartItem: (productId: number) => Promise<void>;
  saveCard: (card: Omit<Card, "cardId">) => Promise<void>;
  fetchCards: (cardType: 'Credit' | 'Debit') => Promise<Card[]>;
  placeOrder: (paymentThrough: 'DEBIT_CARD' | 'CREDIT_CARD') => Promise<number>;
  executePayment: (cardId: number, cvv: number, amount: number, cardType: 'Credit' | 'Debit') => Promise<void>;
  fetchOrders: () => Promise<void>;
  updateProfileAddress: (address: string, phone: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [view, setViewInternal] = useState<string>('landing');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeOrderId, setActiveOrderId] = useState<number | null>(null);
  const [apiConfig, setApiConfigInternal] = useState<ApiConfigState>({ mode: 'simulator', baseUrl: '' });
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [successPaymentDetails, setSuccessPaymentDetails] = useState<{ amount: number; orderId: number } | null>(null);

  // Load API Config and User session from localStorage on startup
  useEffect(() => {
    setApiConfigInternal(getApiConfig());
    const savedUser = localStorage.getItem('ekart_current_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        setViewInternal('home');
      } catch (e) {}
    }
  }, []);

  // Fetch cart data whenever the user changes or the view moves to cart or checkout pages
  useEffect(() => {
    if (user) {
      refreshCart();
    } else {
      setCart([]);
    }
  }, [user]);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setMessage({ text, type });
    // Keep warning texts visible longer, but clear quick green messages
    setTimeout(() => {
      setMessage(current => current?.text === text ? null : current);
    }, 4500);
  };

  const clearToast = () => setMessage(null);

  const setView = (targetView: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setViewInternal(targetView);
  };

  const setApiConfig = (config: ApiConfigState) => {
    setApiConfigInternal(config);
    saveApiConfig(config);
    showToast(`Switched API mode to: ${config.mode.toUpperCase()}`, 'success');
  };

  const refreshCart = async () => {
    if (!user) return;
    try {
      const items = await apiService.getCartProducts(user.emailId);
      setCart(items);
    } catch (e) {
      setCart([]);
    }
  };

  const fetchCards = async (cardType: 'Credit' | 'Debit'): Promise<Card[]> => {
    if (!user) return [];
    try {
      const resp = await apiService.getCards(user.emailId, cardType);
      return resp;
    } catch (e) {
      return [];
    }
  };

  const fetchOrders = async () => {
    if (!user) return;
    try {
      const list = await apiService.getOrders(user.emailId);
      setOrders(list);
    } catch (e) {
      setOrders([]);
    }
  };

  const login = async (emailId: string, password: string): Promise<User> => {
    setLoading(true);
    try {
      const loggedUser = await apiService.login(emailId, password);
      // Inject details matching the user input
      setUser(loggedUser);
      localStorage.setItem('ekart_current_user', JSON.stringify(loggedUser));
      setView('home');
      showToast(`Welcome back, ${loggedUser.name}!`, 'success');
      setLoading(false);
      return loggedUser;
    } catch (e: any) {
      setLoading(false);
      const errMsg = e.message || 'No customer found with the email id / invalid data';
      showToast(errMsg, 'error');
      throw new Error(errMsg);
    }
  };

  const register = async (newUser: User): Promise<string> => {
    setLoading(true);
    try {
      const res = await apiService.register(newUser);
      showToast('Registration successful! Please login.', 'success');
      setView('login');
      setLoading(false);
      return res;
    } catch (e: any) {
      setLoading(false);
      const errorMsg = e.message || 'The email id is already in use. Please try with another email.';
      showToast(errorMsg, 'error');
      throw new Error(errorMsg);
    }
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setCards([]);
    setOrders([]);
    setActiveOrderId(null);
    localStorage.removeItem('ekart_current_user');
    setView('landing');
    showToast('Logged out of EKart', 'success');
  };

  const addToCart = async (productId: number, quantity: number) => {
    if (!user) {
      showToast('Please login to add products to your cart', 'error');
      setView('login');
      return;
    }
    setLoading(true);
    try {
      await apiService.addProductToCart(user.emailId, productId, quantity);
      await refreshCart();
      showToast('Item is successfully added to your cart!', 'success');
    } catch (e: any) {
      const errMsg = e.message || 'Already added to Cart. Go to cart for modifying your selection.';
      showToast(errMsg, 'error');
      throw new Error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const updateCartQty = async (productId: number, quantity: number) => {
    if (!user) return;
    setLoading(true);
    try {
      await apiService.updateQuantity(user.emailId, productId, quantity);
      await refreshCart();
      showToast('Quantity updated successfully', 'success');
    } catch (e: any) {
      showToast(e.message || 'Could not update quantity', 'error');
    } finally {
      setLoading(false);
    }
  };

  const deleteCartItem = async (productId: number) => {
    if (!user) return;
    setLoading(true);
    try {
      await apiService.deleteProductFromCart(user.emailId, productId);
      await refreshCart();
      showToast('Your item has been removed from cart', 'success');
    } catch (e: any) {
      showToast(e.message || 'Could not remove item', 'error');
    } finally {
      setLoading(false);
    }
  };

  const saveCard = async (cardData: Omit<Card, 'cardId'>) => {
    if (!user) return;
    setLoading(true);
    try {
      await apiService.addCard(cardData);
      showToast('Card registered successfully under your profile!', 'success');
      setView('place-order'); // Redirect secure checkout back to confirm order screen as shown in PDF
    } catch (e: any) {
      showToast(e.message || 'Could not register card', 'error');
    } finally {
      setLoading(false);
    }
  };

  const placeOrder = async (paymentThrough: 'DEBIT_CARD' | 'CREDIT_CARD'): Promise<number> => {
    if (!user) throw new Error('Please log in.');
    setLoading(true);
    try {
      const draftId = await apiService.placeDraftOrder(user.emailId, user.address || 'Delivered to Address', paymentThrough);
      setActiveOrderId(draftId);
      setLoading(false);
      return draftId;
    } catch (e: any) {
      setLoading(false);
      showToast(e.message || 'Order drafting failed', 'error');
      throw e;
    }
  };

  const executePayment = async (cardId: number, cvv: number, amount: number, cardType: 'Credit' | 'Debit') => {
    if (!user || activeOrderId === null) {
      showToast('Payment session expired. Please restart checkout.', 'error');
      return;
    }
    setLoading(true);
    setPaymentError(null);
    try {
      // THE PRIMARY MISSION REQUIREMENT: Call to POST /customer/{customerEmailId}/order/{orderId}
      await apiService.makePayment(user.emailId, activeOrderId, cardId, cvv, amount, cardType);
      
      // SUCCESS: Clear fields, update totals, redirect to confirmation page
      setSuccessPaymentDetails({ amount, orderId: activeOrderId });
      setActiveOrderId(null);
      await refreshCart(); // clear items
      setView('success-page');
    } catch (e: any) {
      // FAILURE: Catch exception, redirect user to Failure/Retry page and show message
      const errMsg = e.message || 'We was unable to process the transaction. Invalid CVV or Insufficient Limit.';
      setPaymentError(errMsg);
      setView('failure-page');
    } finally {
      setLoading(false);
    }
  };

  const updateProfileAddress = (address: string, phone: string) => {
    if (!user) return;
    const updated = { ...user, address, phoneNumber: phone };
    setUser(updated);
    localStorage.setItem('ekart_current_user', JSON.stringify(updated));
    showToast('Delivery address and contact info updated!', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        cart,
        cards,
        orders,
        view,
        selectedProduct,
        activeOrderId,
        apiConfig,
        loading,
        message,
        paymentError,
        successPaymentDetails,
        
        setView,
        setSelectedProduct,
        setApiConfig,
        setPaymentError,
        setSuccessPaymentDetails,
        setActiveOrderId,
        showToast,
        clearToast,
        
        login,
        register,
        logout,
        refreshCart,
        addToCart,
        updateCartQty,
        deleteCartItem,
        saveCard,
        fetchCards,
        placeOrder,
        executePayment,
        fetchOrders,
        updateProfileAddress
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
