import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { FormField } from '../components/FormField';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export function LendingScreen() {
  const { token } = useAuth();
  const [borrowerUpiId, setBorrowerUpiId] = useState('');
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');
  const [terms, setTerms] = useState('');
  const [loanId, setLoanId] = useState('');

  const createNote = async () => {
    try {
      const result = await api.createLoan(token, {
        borrowerUpiId,
        amount: Number(amount),
        purpose,
        terms,
      });
      Alert.alert('Promissory note created', `Loan ID: ${result.loanId}`);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const accept = async () => {
    try {
      const result = await api.acceptLoan(token, { loanId });
      Alert.alert('Loan status', result.status);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Lending (Promissory Note)</Text>
      <FormField placeholder="Borrower UPI ID" value={borrowerUpiId} onChangeText={setBorrowerUpiId} />
      <FormField placeholder="Amount" value={amount} onChangeText={setAmount} />
      <FormField placeholder="Purpose" value={purpose} onChangeText={setPurpose} />
      <FormField placeholder="Terms" value={terms} onChangeText={setTerms} />
      <Button title="Create Note" onPress={createNote} />
      <View style={styles.separator} />
      <Text style={styles.subheading}>Accept Existing Note</Text>
      <FormField placeholder="Loan ID" value={loanId} onChangeText={setLoanId} />
      <Button title="Accept Loan" onPress={accept} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 18 },
  subheading: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  separator: { height: 24 },
});
