import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { FormField } from '../components/FormField';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export function SendMoneyScreen() {
  const { token } = useAuth();
  const [receiverUpiId, setReceiverUpiId] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const submit = async () => {
    try {
      const result = await api.sendMoney(token, { receiverUpiId, amount: Number(amount), note });
      Alert.alert('Transfer successful', `Transaction: ${result.transactionId}`);
      setReceiverUpiId('');
      setAmount('');
      setNote('');
    } catch (error) {
      Alert.alert('Transfer failed', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Send Money (UPI)</Text>
      <FormField placeholder="Receiver UPI ID" value={receiverUpiId} onChangeText={setReceiverUpiId} />
      <FormField placeholder="Amount" value={amount} onChangeText={setAmount} />
      <FormField placeholder="Note" value={note} onChangeText={setNote} />
      <Button title="Send" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 20 },
});
