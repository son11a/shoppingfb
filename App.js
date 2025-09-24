import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Alert, TextInput, Button } from 'react-native';
import { useState, useEffect } from 'react';
import { app } from './firebaseConfig';
import { getDatabase, ref, push, onValue, set, remove } from "firebase/database";

const database = getDatabase(app);
export default function App() {

const [product, setProduct] = useState({
  
  title: '',
  amount: ''
});
const [items, setItems] = useState([]);
const handleSave = () => {

  if (product.amount && product.title) {
    const itemsRef = ref(database, 'items/');
      const newItemRef = push(itemsRef);
      const newItem = { ...product, id: newItemRef.key };
      set(newItemRef, newItem);
  }
  else {
    Alert.alert('Error', 'Type product and amount first');
  }
}
useEffect(() => {
  const itemsRef = ref(database, 'items/');
  onValue(itemsRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      const loadedItems = Object.entries(data).map(([key, value]) => ({
        ...value,
        id: key,
      }));
      setItems(loadedItems);
    } else {
      setItems([]); 
    }
  })
}, []);

const deleteItem = (id) => {
  const itemRef = ref(database, `items/${id}`);
  remove(itemRef);
};
  return (
    <View style={styles.container}>
      <TextInput 
      placeholder='Product title' 
      onChangeText={text => setProduct({...product, title: text})}
      value={product.title}/>  
    <TextInput 
      placeholder='Amount' 
      onChangeText={text => setProduct({...product, amount: text})}
      value={product.amount}/>   
    <Button onPress={handleSave} title="Save" /> 

    <FlatList 
    keyExtractor={(item) => item.id}
  renderItem={({item}) => 
    <View style={{flexDirection: 'row'}}>
      <Text style={{fontSize: 18}}>{item.title}, {item.amount} </Text>
      <Text style={{ color: '#ff0000' }} onPress={() => deleteItem(item.id)}>Delete</Text>
    </View>} 
  data={items} />      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
 
});
