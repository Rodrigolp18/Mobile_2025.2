import React, { useState, createContext, useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, ActivityIndicator } from 'react-native';

// Importação das telas
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import UserHomeScreen from './src/screens/UserHomeScreen';
import AdminDashboardScreen from './src/screens/AdminDashboardScreen';
import CouponEditScreen from './src/screens/CouponEditScreen';
import BannerEditScreen from './src/screens/BannerEditScreen';

const Stack = createStackNavigator();
const AuthContext = createContext();

export default function App() {
  const [user, setUser] = useState(null); // null, 'user', ou 'admin'

  // Simulação de autenticação
  const authContext = {
    signIn: (userOrRole) => {
      if (typeof userOrRole === 'string') {
        setUser({
          role: userOrRole,
          name: userOrRole === 'admin' ? 'Seu Barriga' : 'Cliente',
        });
        return;
      }

      setUser(userOrRole);
    },
    signOut: () => setUser(null),
    user,
  };

  return (
    <AuthContext.Provider value={authContext}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {user ? (
            // --- ROTAS LOGADAS ---
            user.role === 'admin' ? (
              <>
                <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
                <Stack.Screen name="CouponEdit" component={CouponEditScreen} />
                <Stack.Screen name="BannerEdit" component={BannerEditScreen} />
              </>
            ) : (
              <Stack.Screen name="UserHome" component={UserHomeScreen} />
            )
          ) : (
            // --- ROTAS PÚBLICAS ---
            <>
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Register" component={RegisterScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContext.Provider>
  );
}

// Hook para usar autenticação nas outras telas
export const useAuth = () => useContext(AuthContext);
