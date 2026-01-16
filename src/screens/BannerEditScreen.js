import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import LeftIcon from '../Imagens/Left icon.svg';
import LogoPromo from '../Imagens/logopromoway.svg';
import LogoText from '../Imagens/Group.svg';
import Avatar from '../Imagens/Avatar.svg';
import Dot from '../Imagens/Dot.svg';

export default function BannerEditScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const topInset = insets.top || 0;

  return (
    <View style={styles.screen}>
      <StatusBar backgroundColor="#ff6a2a" barStyle="light-content" translucent={false} />
      <SafeAreaView edges={['top']} style={styles.safeHeader}>
        <View style={[styles.header, { paddingTop: topInset, height: 64 + topInset }]}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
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
        <View style={styles.banner}>
          <TouchableOpacity style={[styles.navButton, styles.navLeft]}>
            <Dot width={24} height={24} fill="#fff" />
          </TouchableOpacity>

          <View style={styles.bannerMedia}>
            <Text style={styles.bannerText}>Banner</Text>
          </View>

          <TouchableOpacity style={[styles.navButton, styles.navRight]}>
            <Dot width={24} height={24} fill="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.preview}>
            <Text style={styles.previewText}>Esperando arquivo</Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={[styles.button, styles.primaryButton]}>
              <Text style={styles.primaryButtonText}>Inserir imagem</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.primaryButton]}>
              <Text style={styles.primaryButtonText}>Inserir video</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.outlineButton]}>
              <Text style={styles.outlineButtonText}>Velocidade</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.dangerButton]}>
              <Text style={styles.dangerButtonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#243c3f' },
  safeHeader: { backgroundColor: '#ff6a2a' },
  header: {
    backgroundColor: '#ff6a2a',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    position: 'absolute',
    left: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    transform: [{ translateX: -54 }],
  },
  content: { paddingBottom: 32, backgroundColor: '#fff' },
  banner: {
    height: 200,
    backgroundColor: '#ff6a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerMedia: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  navButton: {
    position: 'absolute',
    top: '50%',
    marginTop: -24,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLeft: { left: 32 },
  navRight: { right: 32 },
  navText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  section: {
    backgroundColor: '#d1d5db',
    paddingVertical: 24,
    marginBottom: 24,
  },
  preview: {
    height: 220,
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: '#e5e7eb',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewText: { color: '#6b7280', fontSize: 14, fontWeight: '500' },
  actions: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    justifyContent: 'space-between',
  },
  button: {
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexBasis: '48%',
  },
  primaryButton: { backgroundColor: '#ff6a2a' },
  primaryButtonText: { color: '#fff', fontWeight: '600' },
  outlineButton: { backgroundColor: '#fff', borderWidth: 2, borderColor: '#e5e5e5' },
  outlineButtonText: { color: '#ff6a2a', fontWeight: '600' },
  dangerButton: { backgroundColor: '#ff4d4d' },
  dangerButtonText: { color: '#fff', fontWeight: '600' },
});
