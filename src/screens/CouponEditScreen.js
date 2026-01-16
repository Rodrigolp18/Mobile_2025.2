import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import LeftIcon from '../Imagens/Left icon.svg';
import LogoPromo from '../Imagens/logopromoway.svg';
import LogoText from '../Imagens/Group.svg';
import Avatar from '../Imagens/Avatar.svg';
import CouponIcon from '../Imagens/icone.svg';
import TrashIcon from '../Imagens/lixeira.svg';
import DotBlack from '../Imagens/blackdot.svg';
import DotOrange from '../Imagens/Orangedot.svg';

export default function CouponEditScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const topInset = Math.max(insets.top || 0, StatusBar.currentHeight || 0);
  const [code, setCode] = useState('');
  const [validity, setValidity] = useState('');
  const [discount, setDiscount] = useState('');
  const [paymentTypes, setPaymentTypes] = useState({ pix: true, debito: false });

  const togglePayment = (type) => {
    setPaymentTypes(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const handleSave = () => {
    Alert.alert("Sucesso", "Cupom salvo!");
    navigation.goBack();
  };

  return (
    <View style={styles.screen}>
      <StatusBar backgroundColor="#ff6a2b" barStyle="light-content" translucent={false} />
      <SafeAreaView edges={['top']} style={styles.safeHeader}>
        <View style={[styles.header, { paddingTop: topInset, height: 64 + topInset }]}>
          <TouchableOpacity style={styles.headerBack} onPress={() => navigation.goBack()}>
            <LeftIcon width={18} height={18} fill="#fff" />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <LogoPromo width={24} height={24} />
            <LogoText width={78} height={16} />
          </View>

          <Avatar width={26} height={26} />
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.editor}>
          <View style={styles.editorBackground} />

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <CouponIcon width={32} height={32} />
              <View style={styles.headerActions}>
                <TouchableOpacity style={styles.editButton}>
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveHeaderButton} onPress={handleSave}>
                  <Text style={styles.saveHeaderButtonText}>Salvar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cardDelete} onPress={() => navigation.goBack()}>
                  <TrashIcon width={14} height={14} fill="#fff" />
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.label}>Código do cupom</Text>
            <TextInput
              style={styles.input}
              value={code}
              onChangeText={setCode}
              placeholder="EX: PROMO20"
            />

            <Text style={styles.label}>Válido em</Text>
            <TextInput
              style={styles.input}
              value={validity}
              onChangeText={setValidity}
              placeholder="0 dias, 0 horas"
            />

            <Text style={styles.label}>Forma de pagamento</Text>
            <View style={styles.paymentButtons}>
              <TouchableOpacity
                style={[styles.paymentButton, paymentTypes.pix && styles.paymentButtonActive]}
                onPress={() => togglePayment('pix')}
              >
                <Text style={[styles.paymentText, paymentTypes.pix && styles.paymentTextActive]}>pix</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.paymentButton, paymentTypes.debito && styles.paymentButtonActive]}
                onPress={() => togglePayment('debito')}
              >
                <Text style={[styles.paymentText, paymentTypes.debito && styles.paymentTextActive]}>débito</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Porcentagem de desconto</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={discount}
              onChangeText={setDiscount}
              placeholder="--%"
            />
          </View>

          <View style={styles.bottom}>
            <View style={styles.navigation}>
              <TouchableOpacity style={styles.navButton}>
                <Text style={styles.navButtonText}>‹ Previous</Text>
              </TouchableOpacity>

              <View style={styles.dots}>
                <DotBlack width={7} height={7} />
                <DotOrange width={7} height={7} />
                <DotOrange width={7} height={7} />
                <DotOrange width={7} height={7} />
              </View>

              <TouchableOpacity style={styles.navButton}>
                <Text style={styles.navButtonText}>Next ›</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.whiteSpacer} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#eaeaea' },
  safeHeader: { backgroundColor: '#ff6a2b' },
  header: {
    height: 64,
    backgroundColor: '#ff6a2b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  headerBack: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  content: { paddingBottom: 40 },
  editor: {
    minHeight: 640,
    alignItems: 'center',
    paddingTop: 72,
  },
  editorBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff4ee',
  },
  card: {
    width: 345,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 5,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  editButton: {
    borderWidth: 1,
    borderColor: '#ff6a2b',
    borderRadius: 18,
    paddingVertical: 5,
    paddingHorizontal: 14,
  },
  editButtonText: { color: '#ff6a2b', fontSize: 12 },
  saveHeaderButton: {
    backgroundColor: '#ff6a2b',
    borderRadius: 18,
    paddingVertical: 5,
    paddingHorizontal: 14,
  },
  saveHeaderButtonText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  cardDelete: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#ff4d4d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 11, color: '#444', marginTop: 8, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#d0d0d0',
    borderRadius: 9,
    paddingVertical: 9,
    paddingHorizontal: 11,
    fontSize: 13,
    backgroundColor: '#fff',
  },
  paymentButtons: { flexDirection: 'row', gap: 8, marginBottom: 4 },
  paymentButton: {
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ff6a2b',
    backgroundColor: '#fff',
  },
  paymentButtonActive: { backgroundColor: '#ff6a2b' },
  paymentText: { color: '#ff6a2b', fontSize: 12 },
  paymentTextActive: { color: '#fff', fontWeight: 'bold' },
  bottom: {
    width: '100%',
    backgroundColor: '#fff',
    paddingVertical: 14,
    marginTop: 8,
    alignItems: 'center',
  },
  navigation: {
    width: 345,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navButton: {
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 5,
    paddingHorizontal: 14,
  },
  navButtonText: { fontSize: 12, color: '#333' },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  whiteSpacer: { width: '100%', backgroundColor: '#fff', flex: 1, minHeight: 60 },
});
