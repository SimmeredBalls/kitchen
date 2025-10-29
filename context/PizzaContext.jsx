import React, { createContext, useState, useEffect, useContext } from 'react';
import { Alert } from 'react-native';

import { supabase } from '../config/supabase';

export const PizzaContext = createContext();


const getItemKey = (itemName) => {

    if (itemName.includes('Pepperoni')) return 'pepperoni';
    if (itemName.includes('Margherita')) return 'margherita';
    if (itemName.includes('Cheese')) return 'plainCheese';
    return null;
};


const getItemName = (key) => { 
    if (key === 'pepperoni') return 'Pepperoni Pizza';
    if (key === 'margherita') return 'Margherita Pizza';
    if (key === 'plainCheese') return 'Plain Cheese Pizza';
    return null;
};


export const PizzaProvider = ({ children }) => {


  const [pizzas, setPizzas] = useState({
    pepperoni: 0,
    margherita: 0,
    plainCheese: 0,
  });


  const mapDataToState = (data) => {
    const pizzaMap = data.reduce((acc, item) => {
      const key = getItemKey(item.item_name);
      if (key) {
        acc[key] = item.count;
      }
      return acc;
    }, {});

    setPizzas(prev => ({ ...prev, ...pizzaMap }));
  };



  useEffect(() => {
    

    const fetchInitialPizzas = async () => {
      const { data, error } = await supabase
        .from('inventory')
        .select('item_name, count')
        .eq('item_type', 'pizza');

      if (error) {
        console.error('Supabase fetch error:', error);
        return;
      }
      if (data) {
        mapDataToState(data);
      }
    };

    fetchInitialPizzas();



    const subscription = supabase
      .channel('inventory_changes') 
      .on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'inventory',
          filter: 'item_type=eq.pizza'
        },
        (payload) => {
    
          console.log('🍕 PIZZA REAL-TIME UPDATE RECEIVED:', payload.new);



          if (payload.eventType === 'UPDATE' || payload.eventType === 'INSERT') {
             const item_name = payload.new.item_name;
             const key = getItemKey(item_name);
             
             if (key) {
               setPizzas(prev => ({
                 ...prev,
                 [key]: payload.new.count
               }));
             } else {
               console.warn('🍕 Real-time: Could not map item_name to state key:', item_name);
             }
          }
        }
      )
      .subscribe((status) => { 
        if (status === 'SUBSCRIBED') {
            console.log('🍕 Real-time channel subscribed successfully.');
        } else if (status === 'CHANNEL_ERROR') {

            console.error('🍕 Real-time channel failed to subscribe. Status:', status); 
        }
      });

    return () => {

      supabase.removeChannel(subscription);
    };
  }, []);


  const orderPizza = async (pizzaType) => {
    
    const currentCount = pizzas[pizzaType];
    const newCount = currentCount - 1;

    if (currentCount <= 0) {
      Alert.alert("Sold Out!", `Sorry, we're out of ${pizzaType} pizza!`);
      return false; 
    }

    const itemName = getItemName(pizzaType); 
    if (!itemName) return false;

    const { error } = await supabase
      .from('inventory')
      .update({ count: newCount })
      .eq('item_name', itemName);

    if (error) {
      console.error('Supabase update error (orderPizza):', error);
      Alert.alert('Error', `Failed to place order for ${pizzaType} pizza.`);
      return false;
    }


    return true; 
  };


  const addPizza = async (pizzaType, count = 1) => {
    
    const currentCount = pizzas[pizzaType];
    const newCount = currentCount + count;



    const itemName = getItemName(pizzaType);
    if (!itemName) return;

    const { error } = await supabase
      .from('inventory')
      .update({ count: newCount })
      .eq('item_name', itemName);

    if (error) {
      console.error('Supabase update error (addPizza):', error);
      Alert.alert('Error', `Failed to add ${pizzaType} pizza to inventory.`);
    }
    

  };


  const contextValue = {
    pizzas,
    orderPizza, 
    addPizza,   
  };

  return (
    <PizzaContext.Provider value={contextValue}>
      {children}
    </PizzaContext.Provider>
  );
};


export const usePizzaContext = () => useContext(PizzaContext);
