import { usePizzaContext } from '../../context/PizzaContext';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';
import React, { useState } from 'react';
import { Link } from 'expo-router';

const Kitchen = () => {

  const { pizzas, addPizza } = usePizzaContext();

  const [doughCount, setDoughCount] = useState(10); 
  const [sauceCount, setSauceCount] = useState(10);
  const [cheeseCount, setCheeseCount] = useState(50);
  const [pepperoniCount, setPepperoniCount] = useState(50);
  const [basilCount, setBasilCount] = useState(50); 



  const makePepperoniPizza = () => {
    const requiredDough = 1;
    const requiredSauce = 1;
    const requiredCheese = 5;
    const requiredPepperoni = 5;

    if (doughCount >= requiredDough && sauceCount >= requiredSauce && 
        cheeseCount >= requiredCheese && pepperoniCount >= requiredPepperoni) 
    {

      setDoughCount(d => d - requiredDough);
      setSauceCount(s => s - requiredSauce);
      setCheeseCount(c => c - requiredCheese);
      setPepperoniCount(p => p - requiredPepperoni);
      

      addPizza('pepperoni');
    } else {
      Alert.alert("Out of Stock!");
    }
  };

  const makeMargheritaPizza = () => {
    const requiredDough = 1;
    const requiredSauce = 1;
    const requiredCheese = 5;
    const requiredBasil = 5;

    if (doughCount >= requiredDough && sauceCount >= requiredSauce && 
        cheeseCount >= requiredCheese && basilCount >= requiredBasil) 
    {

      setDoughCount(d => d - requiredDough);
      setSauceCount(s => s - requiredSauce);
      setCheeseCount(c => c - requiredCheese);
      setBasilCount(b => b - requiredBasil);
      

      addPizza('margherita');
    } else {
      Alert.alert("Out of Stock!");
    }
  };

  const makePlainCheesePizza = () => {
    const requiredDough = 1;
    const requiredSauce = 1;
    const requiredCheese = 10;

    if (doughCount >= requiredDough && sauceCount >= requiredSauce && cheeseCount >= requiredCheese) 
    {

      setDoughCount(d => d - requiredDough);
      setSauceCount(s => s - requiredSauce);
      setCheeseCount(c => c - requiredCheese);
      

      addPizza('plainCheese')
    } else {
      Alert.alert("Out of Stock!");
    }
  };



  const IngredientRow = ({ name, count, setter, amount = 1 }) => (
    <View style={styles.row}>
      <Text style={styles.ingredientText}>{name}: {count}</Text>
      <Button
        title={`+${amount}`}
        onPress={() => setter(count + amount)}
      />
    </View>
  );

  const PizzaRow = ({ name, count, onPressHandler }) => {
    const canMake = true; 

    return (
      <View style={styles.row}>
        <Text style={styles.pizzaText}>{name}: {count}</Text>
        <Button
          title="Bake"
          onPress={onPressHandler} 
          color={canMake ? '#2ecc71' : '#e74c3c'} 
        />
      </View>
    );
  };


  return (
    <View style={styles.container}>
      <Text style={styles.header}>🍕 Kitchen Inventory</Text>


      <Text style={styles.sectionHeader}>Available Ingredients</Text>
      
      <IngredientRow name="Pizza Doughs" count={doughCount} setter={setDoughCount} />
      <IngredientRow name="Tomato Sauce" count={sauceCount} setter={setSauceCount} />
      <IngredientRow name="Mozzarella Cheese" count={cheeseCount} setter={setCheeseCount} amount={5} />
      <IngredientRow name="Pepperoni Slices" count={pepperoniCount} setter={setPepperoniCount} amount={10} />
      <IngredientRow name="Basil Leaves" count={basilCount} setter={setBasilCount} amount={10} />

      <Text style={styles.sectionHeader}>Pizzas Ready</Text>
      
      <PizzaRow 
        name="Pepperoni Pizza" 
        count={pizzas.pepperoni} 
        onPressHandler={makePepperoniPizza} 
      />
      <PizzaRow 
        name="Margherita Pizza" 
        count={pizzas.margherita} 
        onPressHandler={makeMargheritaPizza} 
      />
      <PizzaRow 
        name="Plain Cheese Pizza" 
        count={pizzas.plainCheese} 
        onPressHandler={makePlainCheesePizza} 
      />

      <Link href="/Dining" style={styles.link}> 
        <Text style={styles.linkText}>Dining</Text>
      </Link>
    </View>
  );
};

export default Kitchen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 15,
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        paddingBottom: 5,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between', 
        alignItems: 'center',            
        paddingVertical: 8,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#eee',
    },
    ingredientText: {
        fontSize: 16,
        flex: 1, 
        marginRight: 10,
    },
    pizzaText: {
        fontSize: 16,
        fontWeight: '500',
        flex: 1,
        marginRight: 10,
    },
    link: {
      marginTop: 30,
      alignSelf: 'center',
      backgroundColor: '#f39c12',
      padding: 15,
      borderRadius: 8,
    },
    linkText: {
      fontSize: 18,
      color: '#fff',
      fontWeight: 'bold',

    },
});