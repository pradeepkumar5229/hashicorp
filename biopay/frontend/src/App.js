import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginRegisterScreen } from './screens/LoginRegisterScreen';
import { WalletDashboardScreen } from './screens/WalletDashboardScreen';
import { SendMoneyScreen } from './screens/SendMoneyScreen';
import { RequestMoneyScreen } from './screens/RequestMoneyScreen';
import { LendingScreen } from './screens/LendingScreen';
import { TransactionHistoryScreen } from './screens/TransactionHistoryScreen';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { token, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {!token ? (
        <Stack.Navigator>
          <Stack.Screen name="Login" component={LoginRegisterScreen} options={{ title: 'BioPay Login / Register' }} />
        </Stack.Navigator>
      ) : (
        <Stack.Navigator>
          <Stack.Screen name="Dashboard" component={WalletDashboardScreen} />
          <Stack.Screen name="SendMoney" component={SendMoneyScreen} options={{ title: 'Send Money (UPI)' }} />
          <Stack.Screen name="RequestMoney" component={RequestMoneyScreen} options={{ title: 'Request Money' }} />
          <Stack.Screen name="Lending" component={LendingScreen} options={{ title: 'Lending' }} />
          <Stack.Screen name="Transactions" component={TransactionHistoryScreen} options={{ title: 'Transaction History' }} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
