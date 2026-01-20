import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useAuth } from '../../App';
import { addUser } from '../mock/mockDb';
import LoginBackground from '../Imagens/logoprincipal.svg';

export default function RegisterScreen({ navigation }) {
  const { signIn } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    const role = isAdmin ? 'admin' : 'user';
    const result = addUser({ name, email, password, role });
    if (!result.ok) {
      const message =
        result.error === 'email-taken'
          ? 'Esse e-mail ja esta cadastrado.'
          : 'Preencha nome, e-mail e senha para continuar.';
      Alert.alert('Nao foi possivel cadastrar', message);
      return;
    }

    signIn(result.user);
  };

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <LoginBackground width="100%" height="100%" style={styles.heroBackground} />
        <SafeAreaView>
          <View style={styles.heroLogoWrap}>
            <TouchableOpacity
              style={styles.heroLogoTouch}
              onLongPress={() => setIsAdmin(!isAdmin)}
              activeOpacity={0.9}
            />
          </View>
        </SafeAreaView>
      </View>

      <ScrollView contentContainerStyle={styles.card} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Crie sua conta grátis e comece a economizar agora mesmo!</Text>

        <View style={styles.roleSwitch}>
          <TouchableOpacity
            style={[styles.roleButton, !isAdmin && styles.roleButtonActive]}
            onPress={() => setIsAdmin(false)}
          >
            <Text style={[styles.roleText, !isAdmin && styles.roleTextActive]}>Cliente</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleButton, isAdmin && styles.roleButtonActive]}
            onPress={() => setIsAdmin(true)}
          >
            <Text style={[styles.roleText, isAdmin && styles.roleTextActive]}>Loja (ADM)</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            placeholder=" "
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder=" "
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder=" "
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={handleRegister}>
          <Text style={styles.primaryButtonText}>Cadastrar</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Já tem uma conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.footerLink}>Faça o login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ff6a2a' },
  hero: {
    height: 220,
    backgroundColor: '#ff6a2a',
    justifyContent: 'center',
  },
  heroBackground: { position: 'absolute', top: 0, left: 0 },
  heroLogoWrap: { alignItems: 'center', paddingTop: 12 },
  heroLogoTouch: { width: 64, height: 64 },
  card: {
    flexGrow: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  title: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', color: '#1f2937', marginBottom: 18 },
  roleSwitch: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  roleButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ff6a2a',
    backgroundColor: '#fff',
  },
  roleButtonActive: { backgroundColor: '#ff6a2a' },
  roleText: { color: '#ff6a2a', fontSize: 11, fontWeight: '600' },
  roleTextActive: { color: '#fff' },
  field: { marginBottom: 14 },
  label: { fontSize: 12, color: '#2c2c2c', marginBottom: 6 },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  primaryButton: {
    height: 40,
    backgroundColor: '#ff6a2a',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  primaryButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  footer: { marginTop: 18, flexDirection: 'row', justifyContent: 'center' },
  footerText: { fontSize: 11, color: '#6b7280' },
  footerLink: { fontSize: 11, color: '#ff6a2a', fontWeight: '600' },
});
