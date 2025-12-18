import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

const [search, setSearch] = React.useState('');

const SearchBar = (
    <View style={{ width: 300, padding: 8 }}>
        {<TextInput
            style={{
                height: 40,
                borderColor: '#ccc',
                borderWidth: 1,
                borderRadius: 8,
                paddingHorizontal: 10,
                backgroundColor: '#fff',
            }}
            placeholder="Search products..."
            value={search}
            onChangeText={setSearch}
        />}
    </View>
);
const styles = StyleSheet.create({

    searchBar: {
        width: 300,
        padding: 8,
        color: '#fff'
    },

})