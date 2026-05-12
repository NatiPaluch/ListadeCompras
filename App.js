import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  FlatList, KeyboardAvoidingView, Platform, Keyboard, Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker'; 

export default function App() {
  const [item, setItem] = useState('');
  const [categoria, setCategoria] = useState('Fruta');
  const [lista, setLista] = useState([]);

  useEffect(() => {
    async function loadData() {
      const storage = await AsyncStorage.getItem('@lista_compras');
      if (storage) setLista(JSON.parse(storage));
    }
    loadData();
  }, []);

  useEffect(() => {
    async function saveData() {
      await AsyncStorage.setItem('@lista_compras', JSON.stringify(lista));
    }
    saveData();
  }, [lista]);

  const handleAdd = () => {
    if (item.trim() === '') return;
    const novoItem = {
      id: Date.now().toString(),
      nome: item,
      categoria: categoria,
      comprado: false
    };
    setLista([...lista, novoItem]);
    setItem('');
    Keyboard.dismiss();
  };

  const toggleComprado = (id) => {
    setLista(lista.map(i => i.id === id ? { ...i, comprado: !i.comprado } : i));
  };

  const deleteItem = (id) => {
    setLista(lista.filter(i => i.id !== id));
  };

 
  const clearAll = () => {
    Alert.alert("Limpar Lista", "Deseja apagar todos os itens?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sim", onPress: () => setLista([]) }
    ]);
  };

  // Contadores 
  const comprados = lista.filter(i => i.comprado).length;
  const pendentes = lista.length - comprados;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Minha Lista</Text>
        <TouchableOpacity onPress={clearAll}>
          <Ionicons name="trash-bin" size={24} color="#FF5252" />
        </TouchableOpacity>
      </View>

      {/* Exibir contador de itens  */}
      <View style={styles.counterContainer}>
        <Text style={styles.counterText}>Pendentes: {pendentes}</Text>
        <Text style={styles.counterText}>Comprados: {comprados}</Text>
      </View>

      <FlatList
        data={lista}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.itemContainer, item.comprado && styles.itemCompradoBackground]}>
            <TouchableOpacity onPress={() => toggleComprado(item.id)} style={styles.itemLeft}>
              <Ionicons 
                name={item.comprado ? "checkmark-circle" : "ellipse-outline"} 
                size={24} 
                color={item.comprado ? "#4CAF50" : "#555"} 
              />
              <View>
                <Text style={[styles.itemText, item.comprado && styles.textRiscado]}>
                  {item.nome}
                </Text>
                <Text style={styles.categoryText}>{item.categoria}</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => deleteItem(item.id)}>
              <Ionicons name="close-circle" size={24} color="#CCC" />
            </TouchableOpacity>
          </View>
        )}
      />

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="O que comprar?"
          value={item}
          onChangeText={setItem}
        />
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={categoria}
            onValueChange={(itemValue) => setCategoria(itemValue)}
            style={styles.picker}
          >
            <Picker.Item label="Fruta" value="Fruta" />
            <Picker.Item label="Limpeza" value="Limpeza" />
            <Picker.Item label="Bebida" value="Bebida" />
          </Picker>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Ionicons name="add" size={30} color="white" />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  header: { paddingTop: 60, paddingHorizontal: 25, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold' },
  counterContainer: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  counterText: { fontWeight: '600', color: '#666' },
  itemContainer: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 20, marginBottom: 10, elevation: 2 },
  itemCompradoBackground: { backgroundColor: '#E8F5E9' },
  itemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  itemText: { fontSize: 16, marginLeft: 10, fontWeight: '500' },
  textRiscado: { textDecorationLine: 'line-through', color: '#999' },
  categoryText: { fontSize: 12, marginLeft: 10, color: '#2196F3', fontWeight: 'bold' },
  inputArea: { padding: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF' },
  input: { flex: 1, height: 50, backgroundColor: '#F0F2F5', borderRadius: 10, paddingHorizontal: 15 },
  pickerContainer: { width: 100, height: 50, justifyContent: 'center' },
  picker: { width: '100%' },
  addButton: { backgroundColor: '#2196F3', width: 50, height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginLeft: 10 }
});