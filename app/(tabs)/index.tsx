import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, FlatList, TextInput } from 'react-native';
import { collection, addDoc, getDocs } from 'firebase/firestore';
// Importamos la base de datos subiendo dos niveles de carpetas
import { db } from '../../firebaseConfig'; 

export default function App() {
  const [noticias, setNoticias] = useState([]);
  const [nuevaNoticia, setNuevaNoticia] = useState('');

  // R: READ (Recuperar datos)
  const cargarNoticias = async () => {
    const querySnapshot = await getDocs(collection(db, "noticias_hli"));
    const lista = [];
    querySnapshot.forEach((doc) => {
      lista.push({ id: doc.id, ...doc.data() });
    });
    setNoticias(lista);
  };

  useEffect(() => {
    cargarNoticias(); // Cargar al iniciar la app
  }, []);

  // C: CREATE (Agregar datos)
  const agregarNoticia = async () => {
    if (nuevaNoticia.trim() === '') return;
    try {
      await addDoc(collection(db, "noticias_hli"), {
        titulo: nuevaNoticia,
        fecha: new Date().toISOString(),
      });
      setNuevaNoticia(''); // Limpiar input
      cargarNoticias(); // Recargar lista
    } catch (e) {
      console.error("Error al añadir: ", e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Panel de Noticias HLI</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Escribe una nueva noticia..."
        value={nuevaNoticia}
        onChangeText={setNuevaNoticia}
      />
      <Button title="Agregar Noticia" onPress={agregarNoticia} />

      <FlatList
        data={noticias}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.titulo}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 40, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', marginTop: 40 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5, backgroundColor: '#fff' },
  card: { padding: 15, backgroundColor: '#fff', marginBottom: 10, borderRadius: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 3 },
  cardTitle: { fontSize: 16 }
});