import { MaterialIcons } from '@expo/vector-icons';
import { router, useNavigation, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Productitem = (props) => {

    const navigation = useRouter();

    const nav = useNavigation()
    const handleNav = () => {
        nav.navigate('ProductPage', { props: props });
    }

    const [isfavorate, setIsFavorate] = useState(false);
      const [isinCart, setIsInCart] = useState(false);
    

    const onItemPress = () => {
        const str = JSON.stringify({...props,isinCart,isfavorate});
        router.push({
            pathname: "/ProductPage",
            params: { data: str }
        });
    }

    const onLikePress = () => {
        setIsFavorate(!isfavorate);
    }
      const onCartPress = () => {
    setIsInCart(!isinCart);
  }

    return (
        <View style={styles.Ui}>
            <TouchableOpacity onPress={() => onItemPress()}>
                <Image source={props.image} style={styles.image} />
            </TouchableOpacity>

            <View style={styles.asd}>
                <Text style={styles.nameofproduct}>{props.title}</Text>
                <Text style={styles.nameofproduct}>{props.price}</Text>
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
                                color="black"
                            />

                    }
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
                                  color="black"
                                />
                    
                            }
                          </TouchableOpacity>

                </TouchableOpacity>

            </View>


        </View>

    );
}

export default Productitem

const styles = StyleSheet.create({
    asd: {
        flexDirection: 'row',
        width: '100%',
        backgroundColor: '#929191ff',
        justifyContent: 'center',
        alignItems:'center',
        borderRadius: 15,
        borderWidth:2,
        borderColor:'#ffffffff'
    },
    image: {
        width: 350,
        height: 160,
        resizeMode: 'contain',
    },
    Ui: {
        alignSelf:'center',
        width: 350,
        height: 250,
        justifyContent: 'flex-end',
        alignItems: 'center',
        backgroundColor: '#ffffffff',
        borderRadius: 20,
        left: 10,
        borderWidth: 2,
        alignContent: 'center',
        margin: 5
    },
    nameofproduct: {
        padding: 10,
        borderRadius: 0,
        width: 180,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white'
    },
    texts: {

    }
})