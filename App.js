import {NavigationContainer} from 
'@react-navigation/native';

import{createStackNavigator} from '@react-navigation/stack';


import TelaLogin from './janelas/telalogin';
import Menu from './janelas/menu';
import CadProduto from './janelas/cadproduto';

const Stack = createStackNavigator();
export default function App(){
  return(
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={TelaLogin} options={{headerShown:false}}/>  
        <Stack.Screen name="Menu" component={Menu} options={{headerShown:false}} />
        <Stack.Screen name="Produto" component={CadProduto} options={{headerShown:false}} />
      </Stack.Navigator>
    </ NavigationContainer>
  )
}
