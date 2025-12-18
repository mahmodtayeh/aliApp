import Productitem from '@/components/Productitem';
import data from '@/constants/data';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const Index = () => {
    const [search, setSearch] = useState('');

  
    const filteredData = data.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    console.log("Filtered data: ", filteredData);

    
    const renderItems = () => {
        return filteredData.map(item => (
            <Productitem 
                title={item.title} 
                key={item.id} 
                item={item} 
                price={item.price} 
                image={item.image} 
            />
        ));
    };

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search products..."
                    value={search}
                    onChangeText={setSearch}
                />
            </View>
            <ScrollView style={styles.scroll}>
            
            {renderItems()}
           </ScrollView>
            <Text style={styles.welcomeText}>Welcome to the Product List</Text>
            
        </View>
        
    );
};

export default Index;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column', 
        padding: 10,
    },
    searchContainer: {
        width: '100%',    
        padding: 8,
        alignItems: 'center',  
    },
    searchInput: {
        width: '90%',  
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        backgroundColor: '#fff',
    },
    welcomeText: {
        marginTop: 10,
        color: "#d3f7b5",
        fontSize: 18,
        textAlign: 'center',
    },
    scroll:{
        flex:1,
    }
});

