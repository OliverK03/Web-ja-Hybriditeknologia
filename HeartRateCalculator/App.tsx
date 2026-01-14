import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [age, setAge] = useState('');
  const [lower, setLower] = useState(0);
  const [upper, setUpper] = useState(0);

  const calculateHeartRate = (value: string) => {
    setAge(value);
    const numericAge = parseFloat(value);
    
    if (isNaN(numericAge) || value.trim() === '') {
      setLower(0);
      setUpper(0);
    } else {
      const lowerLimit = (220 - numericAge) * 0.65;
      const upperLimit = (220 - numericAge) * 0.85;
      setLower(lowerLimit);
      setUpper(upperLimit);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Heart Rate Limits</Text>
      <Text style={styles.label}>Age</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={age}
        onChangeText={calculateHeartRate}
        placeholder="Enter your age"
      />
      <Text style={styles.result}>Lower limit: {lower.toFixed(0)} bpm</Text>
      <Text style={styles.result}>Upper limit: {upper.toFixed(0)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    width: 200,
    marginBottom: 20,
    fontSize: 16,
  },
  result: {
    fontSize: 18,
    marginVertical: 5,
  },
});
