'use client';

import React, { useState } from 'react';
import { OrderProvider, useOrder } from './OrderContext';
import { X, Trash2, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

// This is the inner component that renders the actual layout
function OrderLayoutContent({ children }: { children: React.ReactNode }) {
  const { orderItems, updateQuantity, removeItem, clearOrder, placeOrder, isPlacingOrder } = useOrder();
  
  const [orderStatus, setOrderStatus] = useState<{
    show: boolean;
    success: boolean;
    message: string;
  } | null>(null);

  // Calculate costs
  const subtotal = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const serviceChargeRate = 0.10; // 10%
  const vatRate = 0.13; // 13%
  const serviceCharge = subtotal * serviceChargeRate;
  const subtotalWithServiceCharge = subtotal + serviceCharge;
  const vatAmount = subtotalWithServiceCharge * vatRate;
  const grandTotal = subtotalWithServiceCharge + vatAmount;

  const handlePlaceOrder = async () => {
    // TODO: Replace with actual user ID from authentication
    const userId = '507f1f77bcf86cd799439011'; // Placeholder user ID
    
    const result = await placeOrder(userId);
    
    setOrderStatus({
      show: true,
      success: result.success,
      message: result.message
    });

    // Auto-hide the notification after 5 seconds
    setTimeout(() => {
      setOrderStatus(null);
    }, 5000);
  };

  return (
    <div className="flex flex-col md:flex-row h-full w-full bg-slate-900 relative">
      {/* Order Status Notification */}
      {orderStatus?.show && (
        <div className="fixed top-4 right-4 z-50 max-w-md animate-slide-in">
          <div className={`${
            orderStatus.success 
              ? 'bg-green-500/20 border-green-500/50' 
              : 'bg-red-500/20 border-red-500/50'
          } border rounded-lg p-4 shadow-lg backdrop-blur-sm`}>
            <div className="flex items-start gap-3">
              {orderStatus.success ? (
                <CheckCircle className="text-green-400 flex-shrink-0 mt-0.5" size={20} />
              ) : (
                <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={20} />
              )}
              <div className="flex-1">
                <p className={`font-semibold ${
                  orderStatus.success ? 'text-green-300' : 'text-red-300'
                }`}>
                  {orderStatus.success ? 'Order Placed!' : 'Order Failed'}
                </p>
                <p className="text-slate-300 text-sm mt-1">{orderStatus.message}</p>
              </div>
              <button 
                onClick={() => setOrderStatus(null)}
                className="text-slate-400 hover:text-slate-200"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content (Menu) */}
      <main className="flex-1 p-4 md:p-6 overflow-y-auto">
        {children}
      </main>
      
      {/* Order Sidebar */}
      <aside className="w-full md:w-96 bg-slate-800/50 border-l border-slate-700 flex flex-col p-4 md:p-6">
        <h2 className="text-xl font-bold text-white mb-4">Current Order</h2>
        
        {orderItems.length === 0 ? (
          <div className="flex-grow flex items-center justify-center">
            <p className="text-slate-400">No items in order.</p>
          </div>
        ) : (
          <div className="flex-grow overflow-y-auto -mr-4 pr-4">
            {orderItems.map((item) => (
              <div key={item._id} className="flex items-center mb-4 text-white">
                <div className="flex-grow">
                  <p className="font-semibold text-sm">{item.name}</p>
                  <p className="text-xs text-slate-400">रू {item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item._id, parseInt(e.target.value) || 0)}
                    className="w-14 bg-slate-700 text-white text-center rounded-md mx-2 p-1"
                    min="1"
                  />
                </div>
                <p className="w-20 text-right font-medium">रू {(item.price * item.quantity).toLocaleString()}</p>
                <button 
                  onClick={() => removeItem(item._id)} 
                  className="ml-3 text-red-400 hover:text-red-300"
                >
                  <X size={18} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Order Summary */}
        <div className="border-t border-slate-700 pt-4 mt-4 text-sm">
          <div className="flex justify-between mb-2 text-slate-300">
            <span>Subtotal</span>
            <span>रू {subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
          </div>
          <div className="flex justify-between mb-2 text-slate-300">
            <span>Service Charge (10%)</span>
            <span>रू {serviceCharge.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
          </div>
          <div className="flex justify-between mb-2 text-slate-300">
            <span>VAT (13%)</span>
            <span>रू {vatAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-white mt-3 pt-3 border-t border-slate-700">
            <span>Grand Total</span>
            <span>रू {grandTotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="mt-6 flex flex-col space-y-3">
          <button 
            onClick={handlePlaceOrder}
            className="w-full bg-cyan-500 text-white font-bold py-3 rounded-md hover:bg-cyan-600 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
            disabled={orderItems.length === 0 || isPlacingOrder}
          >
            {isPlacingOrder ? (
              <>
                <Loader2 size={16} className="mr-2 animate-spin"/>
                Placing Order...
              </>
            ) : (
              'Place Order'
            )}
          </button>
          <button 
            onClick={clearOrder}
            className="w-full bg-red-500/20 text-red-300 font-bold py-3 rounded-md hover:bg-red-500/30 transition-colors flex items-center justify-center disabled:opacity-50"
            disabled={orderItems.length === 0 || isPlacingOrder}
          >
            <Trash2 size={16} className="mr-2"/>
            Clear Order
          </button>
        </div>
      </aside>
    </div>
  );
}

// This is the main Layout component for this route
export default function OrderSystemLayout({ children }: { children: React.ReactNode }) {
  return (
    <OrderProvider>
      <OrderLayoutContent>{children}</OrderLayoutContent>
    </OrderProvider>
  );
}