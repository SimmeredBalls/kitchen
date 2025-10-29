import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { usePizzaContext } from '../../context/PizzaContext'; 
import { Link } from 'expo-router';

const OrderRow = ({ name, typeKey, count, orderHandler }) => (
  <View style={styles.row}>
    <Text style={styles.pizzaText}>{name}</Text>
    <Text style={styles.countText}>Stock: {count}</Text>
    <Button
      title="Order"
      onPress={() => orderHandler(typeKey)} 
      disabled={count <= 0} 
      color="#27ae60"
    />
  </View>
);

export default function Dining() {

  const { pizzas, orderPizza } = usePizzaContext();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🍽️ Dining Room Menu</Text>

      <Text style={styles.sectionHeader}>Available Pizzas</Text>

      <OrderRow
        name="Pepperoni Pizza"
        typeKey="pepperoni"
        count={pizzas.pepperoni}
        orderHandler={orderPizza}
      />
      
      <OrderRow
        name="Margherita Pizza"
        typeKey="margherita"
        count={pizzas.margherita}
        orderHandler={orderPizza}
      />
      
      <OrderRow
        name="Plain Cheese Pizza"
        typeKey="plainCheese"
        count={pizzas.plainCheese}
        orderHandler={orderPizza}
      />

      <Link href="(kitchen)" style={styles.link}> 
        <Text style={styles.linkText}>Back to Kitchen</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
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
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  pizzaText: {
    fontSize: 16,
    flex: 2,
    fontWeight: '500',
  },
  countText: {
    fontSize: 16,
    flex: 1,
    textAlign: 'center',
  },
  link: {
    marginTop: 30,
    alignSelf: 'center',
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 8,
  },
  linkText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
});
