import React, { useCallback, useState } from 'react';
import { Button, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export function WalletDashboardScreen({ navigation }) {
  const { token, logout } = useAuth();
  const [balance, setBalance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBalance = useCallback(async () => {
    if (!token) return;
    setRefreshing(true);
    try {
      const response = await api.getBalance(token);
      setBalance(response.balance);
    } finally {
      setRefreshing(false);
    }
  }, [token]);

  useFocusEffect(useCallback(() => { fetchBalance(); }, [fetchBalance]));

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchBalance} />}
    >
      <Text style={styles.heading}>Wallet Dashboard</Text>
      <Text style={styles.balance}>₹ {Number(balance).toFixed(2)}</Text>
      <View style={styles.buttonGap}><Button title="Send Money (UPI)" onPress={() => navigation.navigate('SendMoney')} /></View>
      <View style={styles.buttonGap}><Button title="Request Money" onPress={() => navigation.navigate('RequestMoney')} /></View>
      <View style={styles.buttonGap}><Button title="Lending / Promissory Note" onPress={() => navigation.navigate('Lending')} /></View>
      <View style={styles.buttonGap}><Button title="Transaction History" onPress={() => navigation.navigate('Transactions')} /></View>
      <View style={styles.buttonGap}><Button title="Logout" onPress={logout} color="#dc2626" /></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, paddingTop: 40 },
  heading: { fontSize: 28, fontWeight: '700' },
  balance: { fontSize: 36, marginVertical: 20, color: '#15803d', fontWeight: '700' },
  buttonGap: { marginBottom: 12 },
});
