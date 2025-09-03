import { SafeAreaView, View, Text, TextInput, Button, Image, Alert } from 'react-native';
import mascara from '../css/estilo.js';
import { useState } from 'react';

export default function TelaLogin({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function acesso() {
    if (email === "adm@g" && senha === "123") {
      navigation.navigate("Menu");
    } else {
      Alert.alert("E-mail ou senha incorretos");
    }
  }

  return (
    <SafeAreaView style={mascara.fundo}>

      <Image 
        source={require('../img/logo.png')} 
        style={mascara.logo}
        resizeMode="contain"
      />

      <Text style={mascara.titulos}>Acesso ao sistema</Text>

      <View style={mascara.form}>
        <TextInput 
          placeholder="Digite seu E-mail" 
          value={email} 
          onChangeText={setEmail} 
          style={mascara.input}
          keyboardType="email-address"
        />
        <TextInput 
          placeholder="Digite sua senha" 
          value={senha} 
          onChangeText={setSenha} 
          style={mascara.input}
          secureTextEntry
        />

        <View style={mascara.botao}>
          <Button title="Acessar" onPress={acesso} color="#3498db" />
        </View>
      </View>
    </SafeAreaView>
  );
}
