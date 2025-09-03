import { StyleSheet } from 'react-native';

const mascara = StyleSheet.create({
  fundo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ecf0f1',
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  titulos: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2c3e50',
  },
  form: {
    width: '100%',
    alignItems: 'center',
  },
  

  botao: {
    width: '90%',
    marginTop: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  input:{

    marginVertical:10,
    marginHorizontal:10,
    backgroundColor:'#9ac234',
    paddingHorizontal:20,
    paddingVertical:10,
    fontSize:15,
    borderRadius:10,
 
  },
   btn:{

    marginVertical:10,
    marginHorizontal:10,
    backgroundColor:'#6A5ACD',
    paddingHorizontal:90,
    paddingVertical:10,
    fontSize:15,
    borderRadius:10,
 
  }


});

export default mascara;
