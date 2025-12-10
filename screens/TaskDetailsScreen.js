// screens/TaskDetailsScreen.js
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function TaskDetailsScreen({ route }) {
  const { task } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>

      <Image source={task.image} style={styles.img} />

      <Text style={styles.bold}>{task.bold}</Text>
      <Text style={styles.desc}>{task.desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#eef0f6',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: "center",
  },
  img: {
    width: '100%',
    height: 240,
    borderRadius: 12,
    marginBottom: 20,
  },
  bold: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
  },
  desc: {
    fontSize: 15,
    color: '#444',
  },
});
