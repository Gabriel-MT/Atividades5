import { useState, useEffect } from 'react';
import { Item } from '../models/Item';
import ItemService from '../services/ItemService';

export const useItemController = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [dialogVisible, setDialogVisible] = useState<boolean>(false);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = () => {
    const allItems = ItemService.getAllItems();
    setItems([...allItems]);
  };

  const addItem = (name: string) => {
    ItemService.addItem(name);
    loadItems();
    setDialogVisible(false);
  };

  const openDialog = () => {
    setDialogVisible(true);
  };

  const closeDialog = () => {
    setDialogVisible(false);
  };

  return {
    items,
    dialogVisible,
    addItem,
    openDialog,
    closeDialog,
  };
};