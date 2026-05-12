import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { FormField } from '../components/FormField';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export function LoginRegisterScreen() {
  const { saveToken } = useAuth();
  const [mode, setMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [upiId, setUpiId] = useState('');
  const [password, setPassword] = useState('');

  const submit = async () => {
    try {
      const payload = mode === 'register'
        ? { fullName, email, upiId, password }
        : { email, password };

      const response = mode === 'register'
        ? await api.register(payload)
        : await api.login(payload);

      await saveToken(response.token);
    } catch (error) {
      Alert.alert('Authentication failed', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>BioPay</Text>
      <Text style={styles.subheading}>{mode === 'login' ? 'Login to your wallet' : 'Create account'}</Text>
      {mode === 'register' && (
        <FormField placeholder="Full name" value={fullName} onChangeText={setFullName} />
      )}
      <FormField placeholder="Email" value={email} onChangeText={setEmail} />
      {mode === 'register' && (
        <FormField placeholder="UPI ID" value={upiId} onChangeText={setUpiId} />
      )}
      <FormField placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <Button title={mode === 'login' ? 'Login' : 'Register'} onPress={submit} />
      <View style={styles.spacer} />
      <Button
        title={mode === 'login' ? 'Need an account? Register' : 'Already registered? Login'}
        onPress={() => setMode(mode === 'login' ? 'register' : 'login')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  heading: { fontSize: 32, fontWeight: '700', marginBottom: 8 },
  subheading: { fontSize: 16, marginBottom: 24, color: '#4b5563' },
  spacer: { height: 10 },
});
