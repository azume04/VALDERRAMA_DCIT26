import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.topBar}>
        <Text style={styles.topBarText}>Student Profile</Text>
      </View>

        <Image 
          source={require('./assets/download.jpg')} 
          style={styles.image}
        />

      <Text style={styles.label}>Name:</Text>
      <Text style={styles.info}>John Michael A. Valderrama</Text>

      <Text style={styles.label}>Age:</Text>
      <Text style={styles.info}>20</Text>

      <Text style={styles.label}>Course/Year/Section:</Text>
      <Text style={styles.info}>BS Computer Science / 3rd Year / BSCS 3-4</Text>

      <Text style={styles.label}>About Me:</Text>
      <Text style={styles.info}>
        I’m a computer science student who loves gym, manwha, manga, games, and wholesome things.
      </Text>

      <Text style={styles.label}>Achievements:</Text>
      <Text style={styles.info}>
      NONE
      </Text>

      <Text style={styles.label}>Skills:</Text>
      <Text style={styles.info}>
        - Thrive under pressure {'\n'}- Logics{'\n'}- Problem Solving
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EFE7',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20,
  },
    topBar: {
    backgroundColor: '#4A90E2',
    width: '100%',
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    elevation: 4,
  },
  topBarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  image: {
     width: 120,
     height: 120,
     borderRadius: 60,
     marginVertical: 10,
     },

  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A4A4A',
    marginTop: 10,
  },
  info: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
});

