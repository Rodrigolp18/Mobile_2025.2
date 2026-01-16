import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../App';
import MenuIcon from '../Imagens/linhas.svg';
import SearchIcon from '../Imagens/search.svg';
import AvatarIcon from '../Imagens/Avatar.svg';
import LogoPromo from '../Imagens/logopromoway.svg';
import LogoText from '../Imagens/Group.svg';
import LeftIcon from '../Imagens/Left icon.svg';
import RightIcon from '../Imagens/Right icon.svg';
import DotBlack from '../Imagens/blackdot.svg';
import DotOrange from '../Imagens/Orangedot.svg';
import CouponIcon from '../Imagens/icone.svg';
import BannerImage from '../Imagens/image 18.png';

export default function AdminDashboardScreen({ navigation }) {
  const { user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const storeName = user?.name || 'CASAS SEU BARRIGA';

  const coupons = [
    { id: '1', title: 'CUPOM SEU BARRIGA, DESCONTO NO PIX E CARTAO DE DEBITO', discount: '15% OFF', time: '1d 0h' },
    { id: '2', title: 'CUPOM SEU BARRIGA, DESCONTO NO PIX E CARTAO DE DEBITO', discount: '20% OFF', time: '1d 4h' },
    { id: '3', title: 'CUPOM SEU BARRIGA, DESCONTO NO PIX E CARTAO DE DEBITO', discount: '10% OFF', time: '2d 5h' },
    { id: '4', title: 'CUPOM SEU BARRIGA, DESCONTO NO PIX E CARTAO DE DEBITO', discount: '10% OFF', time: '0d 0h', expired: true },
  ];

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeHeader}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setMenuOpen(true)} style={styles.menuButton}>
            <MenuIcon width={22} height={16} />
          </TouchableOpacity>
          <View style={styles.headerLogo}>
            <LogoPromo width={22} height={22} />
            <LogoText width={70} height={16} />
          </View>
          <View style={styles.headerRight}>
            <SearchIcon width={18} height={18} />
            <AvatarIcon width={22} height={22} />
          </View>
        </View>
      </SafeAreaView>

      {menuOpen && (
        <View style={styles.menuOverlay}>
          <View style={styles.menuPanel}>
            <SafeAreaView edges={['top']} style={styles.menuSafe}>
              <View style={styles.menuHeader}>
                <TouchableOpacity onPress={() => setMenuOpen(false)} style={styles.menuClose}>
                  <Text style={styles.menuCloseText}>X</Text>
                </TouchableOpacity>
                <View style={styles.menuLogo}>
                  <LogoPromo width={22} height={22} />
                  <LogoText width={70} height={16} />
                </View>
                <AvatarIcon width={22} height={22} />
              </View>
            </SafeAreaView>
            <View style={styles.menuList}>
              {['Inicio', 'Promocoes', 'Lojas', 'Cupons', 'Sobre nos', 'Minha Conta'].map((item) => (
                <TouchableOpacity key={item} style={styles.menuItem}>
                  <Text style={styles.menuItemText}>{item}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={[styles.menuItem, styles.menuItemDanger]}
                onPress={() => {
                  setMenuOpen(false);
                  signOut();
                }}
              >
                <Text style={styles.menuItemDangerText}>Sair da Promo Way</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.menuFooter} />
          </View>
          <TouchableOpacity style={styles.menuSpacer} onPress={() => setMenuOpen(false)} />
        </View>
      )}

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.storeCard}>
          <CouponIcon width={44} height={44} />
          <Text style={styles.storeName}>{storeName}</Text>
          <TouchableOpacity style={styles.editStore} onPress={() => navigation.navigate('CouponEdit')}>
            <Text style={styles.editStoreText}>Edit</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.viewsText}>VOCE TEVE 20 VISUALIZACOES</Text>

        <View style={styles.heroBanner}>
          <Image source={BannerImage} style={styles.heroImage} resizeMode="contain" />
          <View style={styles.heroControls}>
            <TouchableOpacity style={styles.heroNav}>
              <LeftIcon width={14} height={14} fill="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.heroNav}>
              <RightIcon width={14} height={14} fill="#fff" />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.heroDots}>
          <DotBlack width={6} height={6} />
          <DotOrange width={6} height={6} />
          <DotOrange width={6} height={6} />
        </View>
        <TouchableOpacity style={styles.bannerEdit} onPress={() => navigation.navigate('BannerEdit')}>
          <Text style={styles.bannerEditText}>Editar banner</Text>
        </TouchableOpacity>

        <View style={styles.sectionHeaderAlt}>
          <Text style={styles.sectionTitleAlt}>Cupons disponiveis na sua loja</Text>
          <Text style={styles.sectionSubtitleAlt}>Aqui estao os cupons que voce deixou disponivel para os usuarios</Text>
        </View>

        {coupons.map((item) => (
          <View key={item.id} style={[styles.couponCard, item.expired && styles.couponExpired]}>
            <View style={styles.couponHeader}>
              <CouponIcon width={36} height={36} />
              <View style={styles.couponInfo}>
                <Text style={styles.couponStore}>Seu Barriga</Text>
                <Text style={styles.couponTitle}>{item.title}</Text>
              </View>
              <Text style={styles.couponTime}>{item.time}</Text>
            </View>
            <Text style={styles.couponDiscount}>{item.discount}</Text>
            <View style={styles.couponActions}>
              <TouchableOpacity style={styles.trashButton}>
                <Text style={styles.trashText}>🗑</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.couponButton, item.expired && styles.couponButtonDisabled]}>
                <Text style={styles.couponButtonText}>{item.expired ? 'cupom expirado' : 'Visualizar cupom'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.editCoupons} onPress={() => navigation.navigate('CouponEdit')}>
          <Text style={styles.editCouponsText}>Editar cupons</Text>
        </TouchableOpacity>

        <View style={styles.raffleSection}>
          <Text style={styles.sectionTitleAlt}>Sorteios ativos</Text>
          <Text style={styles.sectionSubtitleAlt}>Aqui voce pode visualizar e editar seus sorteios ativos</Text>
          <View style={styles.raffleGrid}>
            {[1, 2, 3, 4].map((item) => (
              <View key={item} style={styles.raffleMini}>
                <TouchableOpacity style={styles.raffleDelete}>
                  <Text style={styles.raffleDeleteText}>Excluir</Text>
                </TouchableOpacity>
                <View style={styles.raffleMiniImage} />
                <Text style={styles.raffleMiniTitle}>Vale compras no Seu Barriga</Text>
                <Text style={styles.raffleMiniSubtitle}>Seu Barriga</Text>
                <TouchableOpacity style={styles.raffleMiniButton}>
                  <Text style={styles.raffleMiniButtonText}>Editar</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>Promo Way.com</Text>
          <Text style={styles.footerText}>Termos de uso · Politicas de privacidade</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ff6a2a' },
  safeHeader: { backgroundColor: '#ff6a2a' },
  header: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLogo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuButton: { padding: 4 },
  menuOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 20,
  },
  menuPanel: {
    width: '100%',
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  menuSpacer: { flex: 1, backgroundColor: 'transparent' },
  menuSafe: { backgroundColor: '#fff' },
  menuHeader: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    justifyContent: 'space-between',
  },
  menuClose: { padding: 4 },
  menuCloseText: { color: '#ff6a2a', fontSize: 20, fontWeight: '700' },
  menuLogo: {
    position: 'absolute',
    left: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    transform: [{ translateX: -55 }],
  },
  menuList: { paddingVertical: 6 },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  menuItemText: { fontSize: 12, color: '#111' },
  menuItemDanger: { borderBottomWidth: 0 },
  menuItemDangerText: { fontSize: 12, color: '#ff6a2a', fontWeight: '700' },
  menuFooter: { height: 16, backgroundColor: '#5a2a1d' },
  content: { paddingBottom: 40, backgroundColor: '#fff4ee' },
  storeCard: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    backgroundColor: '#ff6a2a',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  storeName: { color: '#fff', fontWeight: '700', flex: 1 },
  editStore: {
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  editStoreText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  viewsText: { color: '#ff6a2a', fontSize: 10, textAlign: 'center', marginTop: 10 },
  heroBanner: {
    width: '100%',
    aspectRatio: 359 / 200,
    marginTop: 6,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: { width: '100%', height: '100%' },
  heroControls: {
    position: 'absolute',
    top: 52,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroNav: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroDots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 8, marginBottom: 6 },
  bannerEdit: {
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  bannerEditText: { fontSize: 11, color: '#111', fontWeight: '600' },
  sectionHeaderAlt: { marginTop: 12, padding: 12, backgroundColor: '#ff6a2a' },
  sectionTitleAlt: { color: '#fff', fontSize: 12, fontWeight: '700' },
  sectionSubtitleAlt: { color: '#fff', fontSize: 9, marginTop: 4 },
  couponCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  couponExpired: { backgroundColor: '#e5e7eb' },
  couponHeader: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  couponInfo: { flex: 1 },
  couponStore: { fontSize: 10, color: '#9ca3af' },
  couponTitle: { fontSize: 10, fontWeight: '600', color: '#111' },
  couponTime: { fontSize: 10, color: '#9ca3af' },
  couponDiscount: { fontSize: 14, fontWeight: '800', color: '#ff6a2a', marginTop: 8 },
  couponActions: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  trashButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#ff4d4d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trashText: { color: '#fff', fontSize: 12 },
  couponButton: {
    backgroundColor: '#f3f4f6',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  couponButtonDisabled: { backgroundColor: '#d1d5db' },
  couponButtonText: { fontSize: 10, color: '#111' },
  editCoupons: {
    marginTop: 10,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: '#ff6a2a',
    borderRadius: 12,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#ff6a2a',
  },
  editCouponsText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  raffleSection: { marginTop: 18, paddingHorizontal: 16, paddingBottom: 20, backgroundColor: '#fff4ee' },
  raffleGrid: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  raffleMini: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  raffleDelete: { alignSelf: 'flex-start', backgroundColor: '#ff4d4d', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  raffleDeleteText: { color: '#fff', fontSize: 8 },
  raffleMiniImage: { height: 60, borderRadius: 8, backgroundColor: '#ff6a2a', marginVertical: 8 },
  raffleMiniTitle: { fontSize: 10, fontWeight: '700', color: '#111' },
  raffleMiniSubtitle: { fontSize: 9, color: '#9ca3af', marginBottom: 6 },
  raffleMiniButton: { borderRadius: 8, borderWidth: 1, borderColor: '#ff6a2a', paddingVertical: 4, alignItems: 'center' },
  raffleMiniButtonText: { fontSize: 9, color: '#ff6a2a', fontWeight: '700' },
  footer: { marginTop: 16, padding: 16, backgroundColor: '#1f2937' },
  footerBrand: { color: '#fff', fontWeight: '700' },
  footerText: { color: '#9ca3af', fontSize: 9, marginTop: 6 },
});
