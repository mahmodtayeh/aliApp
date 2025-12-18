import { default as aliAppcontext } from '@/app/store/context';
import AntDesign from '@expo/vector-icons/AntDesign';
import React, { useContext, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';



const CartItem = (props: any) => {

    const [count, setCount] = useState(1);

    const context = useContext(aliAppcontext)
    console.log("prod cart :", context.cart);

    //console.log("props item", props);
    const item = props.data
    const deleteItem = () => {
        const order = context.cart.filter((elem) =>
            elem.title !== item.title)

        context.setCart([...order])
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

    return (
        <View style={styles.card}>
            <TouchableOpacity style={styles.deleteButn} onPress={deleteItem}>
                <AntDesign name="delete" size={24} color="black" />
            </TouchableOpacity>


            <View style={styles.middle}>
                <Text>{item.title}</Text>
                <View style={styles.info}>
                    <Text style={styles.Text}>{item.count + '*' + '$' + item.price}</Text>
                    <Text style={styles.Text}>${item.count * item.price}</Text>
                </View>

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

            <Image source={item.image} style={styles.Image} />
        </View>
    )
}

export default CartItem

const styles = StyleSheet.create({
    Image: {
        width: "40%",
        height: "100%",
        resizeMode: 'contain'
    },
    card: {

        backgroundColor: "white",
        width: '90%',
        height: 150,
        elevation: 5,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        margin: 10,
        borderRadius: 20
    },
    info: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: "100%",
        //borderWidth: 1
    },
    middle: {
        width: "60%",
    },
    deleteButn: {
        width: "10%",
    },
    Text: {
        fontSize: 20,
        color: "grey"
    },
    touch: {
        flexDirection: 'row',
    },
    minus: {
        color: '#000',
        fontSize: 25,
        padding: 10,
    },
    plus: {
        color: '#000',
        fontSize: 25,
        padding: 10,
    },


})