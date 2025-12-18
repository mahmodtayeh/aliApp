import { MaterialIcons } from '@expo/vector-icons'
import { useLocalSearchParams } from 'expo-router'
import React, { useContext, useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import aliAppcontext from './store/context'

const ProductPage = () => {

  const params = useLocalSearchParams()
  const data = JSON.parse(params.data);
  const context = useContext(aliAppcontext)
  const [isfavorate, setIsFavorate] = useState(data.isfavorate);
  const [isinCart, setIsInCart] = useState(data.isinCart);

  const [count, setCount] = useState(1);
  console.log("prod cart :", context.cart);

  const onbuyPress = () => {
    const order = context.cart.find((item) =>
      item.title == data.title)

    if (order) {
      order.count += count
      console.log("udate order: " , order);
      
      context.setCart([...context.cart])
      return
    }



    const orderObj = {
      ...data,
      count,
    }

    const cartCopy = context.cart
    cartCopy.push(orderObj)
    context.setCart([...cartCopy])
  }


  const onplusPress = () => {
    console.log(count);
    setCount(count + 1);
    // console.log("count : ", count);
  };

  const OnMinusPress = () => {
    if (count <= 1) {
      return;
    }
    console.log(count);
    setCount(count - 1);
    // console.log("count : ", count);
  };

  const onLikePress = () => {
    setIsFavorate(!isfavorate);
  }

  const onCartPress = () => {
    setIsInCart(!isinCart);
  }

  return (

    <View style={styles.mainthing}><ScrollView>
      <View style={styles.favo}>
        <TouchableOpacity
          onPress={onLikePress}
        >
          {
            isfavorate ?
              <MaterialIcons
                name="favorite"
                size={24}
                color="red"
              /> :
              <MaterialIcons
                name="favorite"
                size={24}
                color="white"
              />

          }
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onCartPress}
        >

          {
            isinCart ?
              <MaterialIcons
                name="shopping-cart"
                size={24}
                color="blue"
              /> :
              <MaterialIcons
                name="shopping-cart"
                size={24}
                color="white"
              />

          }
        </TouchableOpacity>

      </View>
      <View style={styles.container}>
        <Image source={data.image} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.Page}>{data.title}</Text>
          <Text style={styles.Page}>{data.price}</Text>


          <View style={styles.touch}>
            <TouchableOpacity style={styles.minus} onPress={OnMinusPress}>
              <Text style={styles.minus}>-</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.plus}>
              <Text style={styles.plus}>{count}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.plus} onPress={onplusPress}>
              <Text style={styles.plus}>+</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>

      <View>
        <TouchableOpacity onPress={onbuyPress}>
          <Text style={styles.buy}>add to cart</Text>
        </TouchableOpacity>
      </View>


    </ScrollView>
    </View>


  )
}

export default ProductPage

const styles = StyleSheet.create({
  mainthing: {
    flex: 1,

  },
  favo: {
    //  height: 100,
    width: '100%',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row'
  },
  container: {
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: "space-between",
    height: "75%",
    width: '100%',
    marginBottom:40
  },
  info: {
    width: "50%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center"

  },
  image: {
    width: "50%",
    height: "100%",
    resizeMode: 'contain'
  },
  buy: {
    color: "white",
    fontSize: 35,
    textAlign: "center",
    borderWidth: 5,
    borderColor: "white",
    borderRadius: 35,
    backgroundColor: "green",
    width: "40%",
    alignSelf: "center"
  },
  touch: {
    flexDirection: 'row',
  },
  minus: {
    color: '#ffff',
    fontSize: 25,
    fontWeight: 'bold',
    padding: 10,

  },
  plus: {
    color: '#ffff',
    fontSize: 25,
    fontWeight: 'bold',
    padding: 10,
  },

  Page: {
    color: '#ffff',
    fontSize: 30,
    fontWeight: 'bold',
    padding: 10,

  },

  nameofproduct: {
    color: '#ffffffff',
    fontSize: 30,
    fontWeight: 'bold',
  },

})