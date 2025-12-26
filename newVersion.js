import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, ScrollView } from 'react-native';

export default function App() {
  // State variables for form inputs
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  // Handle form submission
  const handleSubmit = () => {
    // Simple validation for password matching
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // Save submitted data to state
    setSubmittedData({ name, lastName, login, password });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Registration Form</Text>

      {/* Input fields for user information */}
      <TextInput
        placeholder="Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Last Name"
        style={styles.input}
        value={lastName}
        onChangeText={setLastName}
      />
      <TextInput
        placeholder="Login"
        style={styles.input}
        value={login}
        onChangeText={setLogin}
      />
      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        placeholder="Confirm Password"
        style={styles.input}
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      {/* Submit button */}
      <Button title="Submit" onPress={handleSubmit} />

      {/* Display submitted data */}
      {submittedData && (
        <View style={styles.result}>
          <Text>Submitted Data:</Text>
          <Text>Name: {submittedData.name}</Text>
          <Text>Last Name: {submittedData.lastName}</Text>
          <Text>Login: {submittedData.login}</Text>
        </View>
      )}
    </ScrollView>
  );
}

// Styles for the form
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    gap: 10,
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 6,
    marginBottom: 15,
  },
  result: {
    marginTop: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 6,
    width: '100%',
  },
});
