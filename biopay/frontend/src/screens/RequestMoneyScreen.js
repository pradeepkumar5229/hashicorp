import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { FormField } from '../components/FormField';

export function RequestMoneyScreen() {
  const [fromUpi, setFromUpi] = useState('');
  const [amount, setAmount] = useState('');

  const sendRequest = () => {
    Alert.alert(
      'Request Generated',
      `Request ₹${amount || 0} from ${fromUpi}. Share this request over chat/SMS for now.`
    );
    setFromUpi('');
    setAmount('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Request Money</Text>
      <Text style={styles.info}>This screen creates a request note that can be shared manually.</Text>
      <FormField placeholder="From UPI ID" value={fromUpi} onChangeText={setFromUpi} />
      <FormField placeholder="Amount" value={amount} onChangeText={setAmount} />
      <Button title="Create Request" onPress={sendRequest} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 10 },
  info: { marginBottom: 20, color: '#374151' },
});
