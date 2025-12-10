// components/TaskCard.js
import React from 'react';
import { View, Text, StyleSheet, Button, TouchableOpacity } from 'react-native';

export default function TaskCard({ title, description, onPress }) {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onPress} style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
      </TouchableOpacity>

      <Button title="Voir détails" onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    marginVertical: 6,
    elevation: 2,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
  },
  description: {
    marginTop: 6,
    marginBottom: 10,
    color: '#555',
  },
});
