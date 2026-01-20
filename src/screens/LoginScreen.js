import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useAuth } from '../../App';
import { authenticate } from '../mock/mockDb';
import LoginBackground from '../Imagens/logoprincipal.svg';
import LogoIcon from '../Imagens/icone.svg';
import GoogleIcon from '../Imagens/google-icon.svg';

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const role = isAdmin ? 'admin' : 'user';
    if (!email.trim() || !password) {
      Alert.alert('Campos obrigatorios', 'Preencha email e senha para continuar.');
      return;
    }

    const user = authenticate({ email, password, role });
    if (!user) {
      Alert.alert('Acesso negado', 'Email, senha ou perfil incorretos.');
      return;
    }

    signIn(user);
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
        <Text style={styles.title}>Bem-vindo de volta!</Text>
        <Text style={styles.subtitle}>
          Acesse cupons exclusivos e descubra promoções feitas para você.
        </Text>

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
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder=" "
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <View style={styles.fieldHeader}>
            <Text style={styles.label}>Senha</Text>
            <TouchableOpacity>
              <Text style={styles.forgot}>Esqueceu sua senha?</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            style={styles.input}
            placeholder=" "
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
          <Text style={styles.primaryButtonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.googleButton}>
          <GoogleIcon width={16} height={16} />
          <Text style={styles.googleText}>Entrar com o Google</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Nao tem uma conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.footerLink}>Cadastre-se</Text>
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
  heroLogoWrap: { alignItems: 'center', paddingTop: 12 },
  heroBackground: { position: 'absolute', top: 0, left: 0 },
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
  title: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', color: '#1f2937' },
  subtitle: {
    marginTop: 6,
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 20,
  },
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
  fieldHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 12, color: '#2c2c2c', marginBottom: 6 },
  forgot: { fontSize: 11, color: '#6b7280' },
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
  googleButton: {
    marginTop: 10,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  googleText: { color: '#111827', fontSize: 12, fontWeight: '600' },
  footer: { marginTop: 18, flexDirection: 'row', justifyContent: 'center' },
  footerText: { fontSize: 11, color: '#6b7280' },
  footerLink: { fontSize: 11, color: '#ff6a2a', fontWeight: '600' },
});
