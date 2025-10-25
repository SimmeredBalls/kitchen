import React, { createContext, useState, useContext } from 'react';
import { Alert } from 'react-native';


export const PizzaContext = createContext();


export const PizzaProvider = ({ children }) => {

  const [pizzas, setPizzas] = useState({
    pepperoni: 0,
    margherita: 0,
    plainCheese: 0,
  });


  const orderPizza = (pizzaType) => {

    if (pizzas[pizzaType] > 0) {
      setPizzas(prevPizzas => ({
        ...prevPizzas,
        [pizzaType]: prevPizzas[pizzaType] - 1, 
      }));
      return true; 
    } else {
      Alert.alert("Sold Out!", `Sorry, we're out of ${pizzaType} pizza!`);
      return false; 
    }
  };

 
  const addPizza = (pizzaType, count = 1) => {
    setPizzas(prevPizzas => ({
      ...prevPizzas,
      [pizzaType]: prevPizzas[pizzaType] + count,
    }));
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