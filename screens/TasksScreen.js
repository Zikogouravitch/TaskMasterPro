// screens/TasksScreen.js
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';

const TASKS = [
  {
    id: 1,
    title: "UI — composants réutilisables",
    bold: "TaskCard, TaskItem, UserProfile",
    desc: "Conception visuelle et composants partagés pour cohérence",
    image: require('../assets/ui.png'),
  },
  {
    id: 2,
    title: "Navigation — Stack & Bottom Tabs",
    bold: "passage de taskId et userId",
    desc: "Navigation conditionnelle et transmission d'identifiants",
    image: require('../assets/mobile.png'),
  },
  {
    id: 3,
    title: "Auth — navigation conditionnelle",
    bold: "selon authentification",
    desc: "Contrôle d'accès et routes protégées selon session",
    image: require('../assets/lock.png'),
  },
];

export default function TasksScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.mainTitle}>
        Mes Tâches — <Text style={{ fontWeight: 'bold' }}>Vue d'ensemble</Text>
      </Text>

      <Text style={styles.subtitle}>
        Modules de votre application TaskMaster Pro
      </Text>

      {TASKS.map(task => (
        <View key={task.id} style={styles.card}>
          <View style={styles.circle}>
            <Text style={styles.number}>{task.id}</Text>
          </View>

          <Text style={styles.cardTitle}>{task.title}</Text>
          <Text style={styles.cardBold}>{task.bold}</Text>
          <Text style={styles.cardText}>{task.desc}</Text>

          <Image source={task.image} style={styles.img} />

          {/* 🔥 Bouton Voir détails */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("TaskDetails", { task })}
          >
            <Text style={styles.buttonText}>Voir détails</Text>
          </TouchableOpacity>
        </View>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 18,
    backgroundColor: '#eef0f6',
  },
  mainTitle: {
    textAlign: 'center',
    fontSize: 22,
    marginTop: 20,
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  card: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 14,
    marginBottom: 20,
    elevation: 4,
  },
  circle: {
    backgroundColor: '#4c3fd8',
    width: 32,
    height: 32,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  number: { color: 'white', fontWeight: 'bold' },
  cardTitle: { fontWeight: '600', fontSize: 16 },
  cardBold: { fontWeight: 'bold', fontSize: 15, marginBottom: 6 },
  cardText: { fontSize: 13, color: '#444', marginBottom: 10 },
  img: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#4c3fd8',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
});
