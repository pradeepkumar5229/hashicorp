import React, { useCallback, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export function TransactionHistoryScreen() {
  const { token } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchTransactions = useCallback(async () => {
    setRefreshing(true);
    try {
      const response = await api.getTransactions(token);
      setTransactions(response.transactions || []);
    } finally {
      setRefreshing(false);
    }
  }, [token]);

  useFocusEffect(useCallback(() => { fetchTransactions(); }, [fetchTransactions]));

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={transactions}
      keyExtractor={(item) => item.id}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchTransactions} />}
      ListEmptyComponent={<Text>No transactions yet.</Text>}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.amount}>₹ {Number(item.amount).toFixed(2)}</Text>
          <Text>{item.sender_upi} → {item.receiver_upi}</Text>
          <Text>{item.note || 'No note'}</Text>
          <Text>Status: {item.status}</Text>
          <Text>{new Date(item.created_at).toLocaleString()}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  card: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  amount: { fontSize: 18, fontWeight: '700', marginBottom: 4 },
});
