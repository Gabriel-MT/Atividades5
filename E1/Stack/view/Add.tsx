import React, { useState } from 'react';
import { StackParamList } from '../navigation/StackNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { View, Button } from 'react-native';

import { Item } from '../models/Item';
import { useItemController } from '../controllers/ItemController';

type NavigationProp = NativeStackNavigationProp<StackParamList, 'Add'>;

export function AddScreen() {
  const navigation = useNavigation<NavigationProp>();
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

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button title="Voltar para Início"
        onPress={() => navigation.goBack()}/>
    </View>
  );
}