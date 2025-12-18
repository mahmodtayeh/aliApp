import CartItem from "@/components/CartItem";
import React, { useContext, useState } from "react";
import { StyleSheet, View } from "react-native";
import { ScrollView, Text } from "react-native-gesture-handler";
import aliAppcontext from "../store/context";

const Cart = () => {
  const context = useContext(aliAppcontext);
  const cart = context.cart;
  const [totalPrice, setTotalPrice] = useState(0);

  console.log("cart: ", cart);

  const calculateTotal = () => {
    let total = 0;
    cart.forEach((element) => {
      total += element.price * element.count;
    });
    return total;
  };

  const renderItems = () => {
    return cart.map((item: any) => {
      // console.log("item", item);
      return <CartItem count={item.count} data={item} />;
    });
  };

  return (
    <ScrollView>
      <View style={styles.cart1}>{renderItems()}</View>
      <View style={styles.fullprice}>
        <Text style={styles.total}>total: {calculateTotal()}</Text>
      </View>
    </ScrollView>
  );
};

export default Cart;

const styles = StyleSheet.create({
  cart1: {
    flex: 1,
    color: "white",
  },
  fullprice: {
    alignItems: "center",
    borderWidth: 2,
    borderColor: "white",
    borderRadius: 25,
  },
  total: {
    color: "white",
    fontWeight: "bold",
    fontSize: 25,
  },
});
