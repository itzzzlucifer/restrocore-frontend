'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define the MenuItem type matching the API structure
type MenuItem = {
  _id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
};

// Define the structure of an item within the order (menu item + quantity)
export interface OrderItem extends MenuItem {
  quantity: number;
}

// Define the shape of our context state and functions
interface OrderContextType {
  orderItems: OrderItem[];
  addItem: (item: OrderItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearOrder: () => void;
  placeOrder: (userId: string) => Promise<{ success: boolean; message: string; orderId?: string }>;
  isPlacingOrder: boolean;
}

// Create the context with a default undefined value
const OrderContext = createContext<OrderContextType | undefined>(undefined);

// Custom hook for easy access to the order context
export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};

// Provider component that will wrap our order pages
export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Function to add an item to the order
  const addItem = (itemToAdd: OrderItem) => {
    setOrderItems((prevItems) => {
      const existingItem = prevItems.find((item) => item._id === itemToAdd._id);
      if (existingItem) {
        // If item already exists, just increase its quantity
        return prevItems.map((item) =>
          item._id === itemToAdd._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Otherwise, add the new item to the order list
      return [...prevItems, { ...itemToAdd, quantity: 1 }];
    });
  };

  // Function to remove an item completely from the order
  const removeItem = (itemId: string) => {
    setOrderItems((prevItems) => prevItems.filter((item) => item._id !== itemId));
  };

  // Function to update the quantity of a specific item
  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      // If quantity is 0 or less, remove the item
      removeItem(itemId);
    } else {
      setOrderItems((prevItems) =>
        prevItems.map((item) =>
          item._id === itemId ? { ...item, quantity } : item
        )
      );
    }
  };
    
  // Function to clear the entire order
  const clearOrder = () => {
    setOrderItems([]);
  };

  // Function to place an order via the API
  const placeOrder = async (userId: string): Promise<{ success: boolean; message: string; orderId?: string }> => {
    if (orderItems.length === 0) {
      return { success: false, message: 'No items in order' };
    }

    setIsPlacingOrder(true);
    
    try {
      // Calculate totals
      const subtotal = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
      const serviceCharge = subtotal * 0.10;
      const subtotalWithServiceCharge = subtotal + serviceCharge;
      const vatAmount = subtotalWithServiceCharge * 0.13;
      const grandTotal = subtotalWithServiceCharge + vatAmount;

      // Generate a unique order ID
      const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

      // Prepare the order payload
      const orderPayload = {
        orderId,
        items: orderItems.map(item => ({
          menuItemId: item._id,
          quantity: item.quantity
        })),
        total: parseFloat(grandTotal.toFixed(2)),
        userId,
        status: 'Pending'
      };

      // Send the order to the API
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderPayload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to place order');
      }

      // Clear the order after successful placement
      clearOrder();

      return {
        success: true,
        message: data.message || 'Order placed successfully!',
        orderId: data.data?.order?.orderId
      };
    } catch (error) {
      console.error('Error placing order:', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to place order'
      };
    } finally {
      setIsPlacingOrder(false);
    }
  };

  // Provide the state and functions to all children
  const value = {
    orderItems,
    addItem,
    removeItem,
    updateQuantity,
    clearOrder,
    placeOrder,
    isPlacingOrder,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};