// components/TaskItem.js
import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export default function TaskItem({ title, initialDone = false }) {
  const [done, setDone] = useState(initialDone);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, done && styles.done]}>{title}</Text>
      <Switch value={done} onValueChange={setDone} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
  },
  title: {
    fontSize: 16,
  },
  done: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
});
