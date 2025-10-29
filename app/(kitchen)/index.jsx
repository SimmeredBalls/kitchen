import { usePizzaContext } from '../../context/PizzaContext';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';
import React, { useState, useEffect } from 'react';
import { Link } from 'expo-router';
import { supabase } from '../../config/supabase'; 

const Kitchen = () => {


  const { pizzas, addPizza } = usePizzaContext();



  const [ingredients, setIngredients] = useState({
      'Pizza Doughs': 0,
      'Tomato Sauce': 0,
      'Mozzarella Cheese': 0,
      'Pepperoni Slices': 0,
      'Basil Leaves': 0,
    });


  // --- RESTORED: Simple Initial Fetch Function ---
  // This function fetches the initial inventory from the database.
  const fetchInventory = async () => {
    const { data, error } = await supabase
      .from('inventory')
      .select('item_name, count')
      .eq('item_type', 'ingredient'); 

    if (error) {
      console.error('Supabase fetch error:', error);
      Alert.alert('Error', 'Could not load inventory from server.');
      return;
    }

    if (data) {
      const newIngredients = data.reduce((acc, item) => {
        acc[item.item_name] = item.count;
        return acc;
      }, {});
      setIngredients(newIngredients);
    }
  };


  // --- RESTORED: Simple Initial Fetch useEffect ---
  // Fetch initial data when the component mounts.
  useEffect(() => {
    fetchInventory();
  }, []); 


  // --- MODIFIED FOR SPEED: Local state update added back for instant feedback ---
  const updateIngredientCount = async (name, newCount) => {

    // ADDED BACK: Update local state immediately for instant visual feedback.
    setIngredients(prev => ({
      ...prev,
      [name]: newCount,
    }));


    const { error } = await supabase
            .from('inventory')
            .update({ count: newCount })
            .eq('item_name', name); 
        
        if (error) {
            console.error('Supabase update error:', error);

            Alert.alert('Error', `Failed to update ${name} inventory in the database.`);
        }
  };


  const makePepperoniPizza = async () => {
    const required = { dough: 1, sauce: 1, cheese: 5, pepperoni: 5 };
    
    if (ingredients['Pizza Doughs'] >= required.dough &&
        ingredients['Tomato Sauce'] >= required.sauce && 
        ingredients['Mozzarella Cheese'] >= required.cheese && 
        ingredients['Pepperoni Slices'] >= required.pepperoni) 
    {
      // Ingredients update local state instantly, then the DB.
      await updateIngredientCount('Pizza Doughs', ingredients['Pizza Doughs'] - required.dough);
      await updateIngredientCount('Tomato Sauce', ingredients['Tomato Sauce'] - required.sauce);
      await updateIngredientCount('Mozzarella Cheese', ingredients['Mozzarella Cheese'] - required.cheese);
      await updateIngredientCount('Pepperoni Slices', ingredients['Pepperoni Slices'] - required.pepperoni);
      
      // Pizza count update still relies on the context listener for shared state.
      await addPizza('pepperoni');
    } else {
      Alert.alert("Out of Stock!", "Not enough ingredients to make a Pepperoni Pizza.");
    }
  };

  const makeMargheritaPizza = async () => { 
    const required = { dough: 1, sauce: 1, cheese: 5, basil: 5 };

    if (ingredients['Pizza Doughs'] >= required.dough && 
        ingredients['Tomato Sauce'] >= required.sauce && 
        ingredients['Mozzarella Cheese'] >= required.cheese && 
        ingredients['Basil Leaves'] >= required.basil) 
    {

      await updateIngredientCount('Pizza Doughs', ingredients['Pizza Doughs'] - required.dough);
      await updateIngredientCount('Tomato Sauce', ingredients['Tomato Sauce'] - required.sauce);
      await updateIngredientCount('Mozzarella Cheese', ingredients['Mozzarella Cheese'] - required.cheese);
      await updateIngredientCount('Basil Leaves', ingredients['Basil Leaves'] - required.basil);
      
      await addPizza('margherita');
    } else {
      Alert.alert("Out of Stock!", "Not enough ingredients to make a Margherita Pizza.");
    }
  };

  const makePlainCheesePizza = async () => {
    const required = { dough: 1, sauce: 1, cheese: 10 };

    if (ingredients['Pizza Doughs'] >= required.dough && 
        ingredients['Tomato Sauce'] >= required.sauce && 
        ingredients['Mozzarella Cheese'] >= required.cheese) 
    {

      await updateIngredientCount('Pizza Doughs', ingredients['Pizza Doughs'] - required.dough);
      await updateIngredientCount('Tomato Sauce', ingredients['Tomato Sauce'] - required.sauce);
      await updateIngredientCount('Mozzarella Cheese', ingredients['Mozzarella Cheese'] - required.cheese);
      
      await addPizza('plainCheese')
    } else {
      Alert.alert("Out of Stock!", "Not enough ingredients to make a Plain Cheese Pizza.");
    }
  };


  const IngredientRow = ({ name, setter, amount = 1 }) => (
    <View style={styles.row}>
      <Text style={styles.ingredientText}>{name}: {ingredients[name]}</Text> 
      <Button
        title={`+${amount}`}

        onPress={() => setter(name, ingredients[name] + amount)} 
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
      
      <IngredientRow name="Pizza Doughs" setter={updateIngredientCount} />
      <IngredientRow name="Tomato Sauce" setter={updateIngredientCount} />
      <IngredientRow name="Mozzarella Cheese" setter={updateIngredientCount} amount={5} />
      <IngredientRow name="Pepperoni Slices" setter={updateIngredientCount} amount={10} />
      <IngredientRow name="Basil Leaves" setter={updateIngredientCount} amount={10} />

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

      <Link href="(dining)" style={styles.link}> 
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
