// screens/ProfileScreen.js
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function ProfileScreen({ userId }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil utilisateur</Text>

      <Image
        source={{ uri: "https://thumbs.dreamstime.com/b/vector-user-icon-7337510.jpg" }}
        style={styles.avatar}
      />

      <Text style={styles.label}>Nom :</Text>
      <Text style={styles.value}>Admin User</Text>

      <Text style={styles.label}>ID :</Text>
      <Text style={styles.value}>{userId}</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#eef0f6',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    marginTop: 10,
    color: '#555',
    fontWeight: '600',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});
