import {SafeAreaView,Text,TextInput,TouchableOpacity,ScrollView} from 'react-native';
import {useState} from 'react';

import { MaterialCommunityIcons } 
from '@expo/vector-icons';

import mascara from '../css/estilo';

import Firebase from '../factory/firebase';


export default function CadProduto(){
 
  const[produto,setProduto]=useState('');
  const[modelo,setModelo]=useState('');
  const[marca,setMarca]=useState('');
  const[quantidade,setQuantidade]=useState('');
  const[valor,setValor]=useState('');

  function InserirProduto(){
    Firebase.firestore().collection('tbproduto').add({
      produto:produto,
      modelo:modelo,
      marca:marca,
      quantidade:quantidade,
      valor:valor,
    })
    setProduto('');
    setModelo('');
    setMarca('');
    setQuantidade('');
    setValor('');
    alert("Dados cadastrado com sucesso!");
  }

  return (
    <SafeAreaView style={mascara.fundo}>
      <Text style={mascara.titulos}>Cadastro de Produto</Text>
       <ScrollView vertical>
     

             
          


           <TextInput style={mascara.input} placeholder="Digite o produto"  value={produto} onChangeText={setProduto} />
           <TextInput style={mascara.input} placeholder="Digite o modelo"  value={modelo} onChangeText={setModelo} />
           <TextInput style={mascara.input} placeholder="Digite a marca"  value={marca} onChangeText={setMarca} />
           <TextInput style={mascara.input} placeholder="Digite a quantidade"  value={quantidade} onChangeText={setQuantidade} />
           <TextInput style={mascara.input} placeholder="Digite o valor"  value={valor} onChangeText={setValor} />

 <TouchableOpacity style={mascara.btn} onPress={InserirProduto}>
                  <MaterialCommunityIcons 
                  name="floppy"
                  color={color='#000'}
                  size={size=30} 
                  />
            </TouchableOpacity>
           

           
    </ScrollView>
    </SafeAreaView>
  );
}