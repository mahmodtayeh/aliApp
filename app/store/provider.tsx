import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import aliAppcontext from './context';

const provider = (props : any) => {

const [cart , setCart] = useState([])

const value = {
  cart,
  setCart,
};

  return (
   <aliAppcontext.Provider value = {value}>
    {props.children}
    </aliAppcontext.Provider>
  )
}

export default provider

const styles = StyleSheet.create({})