import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ItemView } from '../view/ItemView';
import { AddScreen } from '../view/Add';

export type StackParamList = {
  Home: undefined;
  Add: undefined;
};

const Stack = createNativeStackNavigator<StackParamList>();

export function StackNavigator() {
  return (
    <Stack.Navigator >
      <Stack.Screen
        name="Home"
        component={ItemView}
        options={{ title: 'Início' }}
      />
      <Stack.Screen
        name="Add"
        component={AddScreen}
        options={{ title: 'adicinar item' }}
      />
    </Stack.Navigator>
  );
}