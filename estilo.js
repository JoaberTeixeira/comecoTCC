import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
  },
  containerHome: {
    flex: 1,
    backgroundColor: '#527954ff',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
  },
  titulo: {
    fontSize: 20,
    fontWeight: 700,
    color: '#005362',
    marginTop: 140,  
    marginBottom: 40
  },
  inputView: {
    width: '55%',
    marginBottom: 20,
  },
  input: {
    marginBottom: 20,
    backgroundColor: '#fff'
  },
  buttonView: {
    width: '55%',
  },
  button: {
    backgroundColor: '#005362',
    width: '100%',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontWeight: 700,
    fontSize: 15
  },
  buttonSec: {
    backgroundColor: '#fff',
    borderColor: '#005362',
    borderWidth: 2
  },
  buttonSecText: {
    color: '#005362'
  }
});
