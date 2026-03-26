import React, { useState } from 'react';
import { StackParamList } from '../navigation/StackNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import {View,Text,FlatList,TouchableOpacity,Modal,TextInput,Alert,Button
} from 'react-native';
import { Item } from '../models/Item';
import { useItemController } from '../controllers/ItemController';

type NavigationProp = NativeStackNavigationProp<StackParamList, 'Home'>;

export const ItemView: React.FC = () => {
  
  const { items, dialogVisible, addItem,removeItemById, openDialog, closeDialog } = useItemController();
  const [inputText, setInputText] = useState<string>('');

  const handleAddItem = () => {
    const text = inputText.trim();

  if (text.length <= 2) {
    alert('O item deve ter mais de 2 letras');
    return;
  }
  const itemExists = items.some(
    (item) => item.name.toLowerCase() === text.toLowerCase()
  );

  if (itemExists) {
    alert('Este item já existe na lista');
    return;
  }
      addItem(inputText.trim());
      setInputText('');
      
  };

  const handleremoveItem = () => {
    const text = inputText.trim();

     if (text.length < 1) {
    alert('Digita um id que mair que 0');
    return;
  }
   removeItemById(inputText.trim());
      setInputText('');
  }
  

   <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button
        title="Ir para adicionar"
        onPress={() => navigation.navigate('Add')}
      />
    </View>


  const renderItem = ({ item }: { item: Item }) => (
    <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
      <Text>{item.name}</Text>
      <TouchableOpacity
        onPress={handleremoveItem}
        style={{
          backgroundColor: '#007bff',
          padding: 12,
          borderRadius: 4,
          marginBottom: 16,
        }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>Remover Item</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TouchableOpacity
        onPress={openDialog}
        style={{
          backgroundColor: '#007bff',
          padding: 12,
          borderRadius: 4,
          marginBottom: 16,
        }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>Adicionar Item</Text>
      </TouchableOpacity>

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />

      <Modal visible={dialogVisible} transparent animationType="slide">
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.5)',
        }}>
          <View style={{
            width: 300,
            padding: 20,
            backgroundColor: 'white',
            borderRadius: 8,
          }}>
            <Text style={{ fontSize: 18, marginBottom: 16 }}>Adicionar Item</Text>
            
            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder="Nome do item"
              style={{
                borderWidth: 1,
                borderColor: '#ccc',
                padding: 8,
                marginBottom: 16,
                borderRadius: 4,
              }}
            />

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <TouchableOpacity
                onPress={closeDialog}
                style={{ padding: 12, backgroundColor: '#ccc', borderRadius: 4, flex: 0.45 }}
              >
                <Text style={{ textAlign: 'center' }}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleAddItem}
                style={{ padding: 12, backgroundColor: '#007bff', borderRadius: 4, flex: 0.45 }}
              >
                <Text style={{ color: 'white', textAlign: 'center' }}>Adicionar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};