import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Order = {
  id: string;
  crop: string;
  quantity: number;
  price: number;
  status: string;
  buyer: string;
  deliveryTime: string;
};

export type MarketItem = {
  id: number;
  crop: string;
  price: number;
  demand: number;
  quality: string;
  trend: string;
};

export type Farmer = {
  name: string;
  phone: string;
  location: string;
  balance: number;
  rating: number;
  crops: string[];
};

export type FarmerContextType = {
  farmer: Farmer;
  orders: Order[];
  marketData: MarketItem[];
  updateOrderStatus: (orderId: string, status: string) => void;
  acceptOrder: (crop: string, quantity: number) => void;
  setFarmer: React.Dispatch<React.SetStateAction<Farmer>>;
};

const defaultContext: FarmerContextType = {
  farmer: {
    name: '',
    phone: '',
    location: '',
    balance: 0,
    rating: 0,
    crops: [],
  },
  orders: [],
  marketData: [],
  updateOrderStatus: () => {},
  acceptOrder: () => {},
  setFarmer: () => {},
};

const FarmerContext = createContext<FarmerContextType>(defaultContext);

export const FarmerProvider = ({ children }: { children: ReactNode }) => {
  const [farmer, setFarmer] = useState<Farmer>({
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    location: 'Nashik, Maharashtra',
    balance: 12450,
    rating: 4.8,
    crops: ['Tomatoes', 'Onions', 'Potatoes'],
  });

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'FL2845',
      crop: 'Tomatoes',
      quantity: 50,
      price: 40,
      status: 'preparing',
      buyer: 'Spicy Bite Kitchen',
      deliveryTime: 'Tomorrow 6:00 AM'
    }
  ]);

  const [marketData, setMarketData] = useState<MarketItem[]>([
    {
      id: 1,
      crop: 'Tomatoes',
      price: 40,
      demand: 200,
      quality: 'Grade A',
      trend: 'high'
    }
  ]);

  const updateOrderStatus = (orderId: string, status: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const acceptOrder = (crop: string, quantity: number) => {
    const newOrder: Order = {
      id: `FL${Math.floor(1000 + Math.random() * 9000)}`,
      crop,
      quantity,
      price: marketData.find(item => item.crop === crop)?.price || 0,
      status: 'preparing',
      buyer: 'New Restaurant',
      deliveryTime: 'Tomorrow 6:00 AM'
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  return (
    <FarmerContext.Provider value={{ 
      farmer, 
      orders, 
      marketData, 
      updateOrderStatus, 
      acceptOrder,
      setFarmer 
    }}>
      {children}
    </FarmerContext.Provider>
  );
};

export const useFarmer = () => useContext(FarmerContext);