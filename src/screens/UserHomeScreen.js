import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Image, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../App';
import MenuIcon from '../Imagens/linhas.svg';
import SearchIcon from '../Imagens/search.svg';
import AvatarIcon from '../Imagens/Avatar.svg';
import LeftIcon from '../Imagens/Left icon.svg';
import RightIcon from '../Imagens/Right icon.svg';
import DotBlack from '../Imagens/blackdot.svg';
import DotOrange from '../Imagens/Orangedot.svg';
import CouponIcon from '../Imagens/icone.svg';
import LogoPromo from '../Imagens/logopromoway.svg';
import LogoText from '../Imagens/Group.svg';
import BannerImage from '../Imagens/image 18.png';
import ProductImage from '../Imagens/Rectangle54.png';
import PromoImage from '../Imagens/Group 12.png';
import RaffleImage from '../Imagens/Rectangle 1733.png';

export default function UserHomeScreen() {
  const { signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [offers, setOffers] = useState([]);
  const [offersStatus, setOffersStatus] = useState({ loading: true, error: '' });
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadOffers = async () => {
      try {
        setOffersStatus({ loading: true, error: '' });
        const response = await fetch('https://api.escuelajs.co/api/v1/products?offset=0&limit=8');
        if (!response.ok) {
          throw new Error('request-failed');
        }
        const data = await response.json();
        if (isMounted) {
          setOffers(Array.isArray(data) ? data : []);
          setOffersStatus({ loading: false, error: '' });
        }
      } catch (error) {
        if (isMounted) {
          setOffers([]);
          setOffersStatus({ loading: false, error: 'Nao foi possivel carregar as ofertas.' });
        }
      }
    };

    const loadCategories = async () => {
      try {
        const response = await fetch('https://api.escuelajs.co/api/v1/categories');
        if (!response.ok) {
          throw new Error('request-failed');
        }
        const data = await response.json();
        if (isMounted) {
          setCategories(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (isMounted) {
          setCategories([]);
        }
      }
    };

    loadOffers();
    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  const currencyFormatter = useMemo(
    () => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }),
    []
  );

  const filteredOffers = useMemo(() => {
    if (!selectedCategoryId) {
      return offers;
    }

    return offers.filter((item) => item.category?.id === selectedCategoryId);
  }, [offers, selectedCategoryId]);

  const coupons = useMemo(() => filteredOffers.slice(0, 4), [filteredOffers]);
  const primaryProducts = useMemo(() => filteredOffers.slice(4, 6), [filteredOffers]);
  const recommendedProducts = useMemo(() => filteredOffers.slice(6, 8), [filteredOffers]);

  const getProductImage = (item) => {
    if (item?.images?.length) {
      return { uri: item.images[0] };
    }
    if (item?.image) {
      return { uri: item.image };
    }
    return ProductImage;
  };

  const STORE_DOMAIN_BY_CATEGORY = {
    Clothes: 'https://www.cea.com.br',
    Electronics: 'https://www.magazineluiza.com.br',
    Furniture: 'https://www.tokstok.com.br',
    Shoes: 'https://www.netshoes.com.br',
    Others: 'https://www.americanas.com.br',
  };
  const DEFAULT_STORE_DOMAIN = 'https://www.americanas.com.br';

  const openProductLink = (item) => {
    if (!item) {
      return;
    }

    const categoryName = item.category?.name;
    const storeUrl = STORE_DOMAIN_BY_CATEGORY[categoryName] || DEFAULT_STORE_DOMAIN;
    Linking.openURL(storeUrl);
  };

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

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterChip, !selectedCategoryId && styles.filterActive]}
            onPress={() => setSelectedCategoryId(null)}
          >
            <Text style={[styles.filterText, !selectedCategoryId && styles.filterTextActive]}>Todos</Text>
          </TouchableOpacity>
          {categories.slice(0, 8).map((category) => {
            const isActive = selectedCategoryId === category.id;
            return (
              <TouchableOpacity
                key={category.id}
                style={[styles.filterChip, isActive && styles.filterActive]}
                onPress={() => setSelectedCategoryId(category.id)}
              >
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>{category.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Cupons em destaque</Text>
            <View style={styles.sectionDots}>
              <DotBlack width={6} height={6} />
              <DotOrange width={6} height={6} />
              <DotOrange width={6} height={6} />
            </View>
          </View>
          <Text style={styles.sectionSubtitle}>
            Ofertas selecionadas para voce economizar mais e descobrir produtos que valem a pena.
          </Text>

          {offersStatus.loading && <Text style={styles.sectionSubtitle}>Carregando ofertas...</Text>}
          {!!offersStatus.error && <Text style={styles.sectionSubtitle}>{offersStatus.error}</Text>}
          {!offersStatus.loading && !offersStatus.error && coupons.map((item) => (
            <View key={item.id} style={styles.couponCard}>
              <View style={styles.couponHeader}>
                <CouponIcon width={36} height={36} />
                <View style={styles.couponInfo}>
                  <Text style={styles.couponStore}>{item.category?.name || 'Loja parceira'}</Text>
                  <Text style={styles.couponTitle}>{item.title}</Text>
                </View>
                <Text style={styles.couponTime}>24 h</Text>
              </View>
              <Text style={styles.couponDiscount}>Oferta {currencyFormatter.format(item.price)}</Text>
              <TouchableOpacity style={styles.couponButton} onPress={() => openProductLink(item)}>
                <Text style={styles.couponButtonText}>Visualizar cupom</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.sectionAlt}>
          <Text style={styles.sectionTitleAlt}>Produtos mais visualizados</Text>
          <Text style={styles.sectionSubtitleAlt}>Ofertas selecionadas para voce economizar mais e descobrir</Text>
          <View style={styles.productRow}>
            {!offersStatus.loading && !offersStatus.error && primaryProducts.map((item) => (
              <View key={item.id} style={styles.productCard}>
                <Image source={getProductImage(item)} style={styles.productImage} resizeMode="cover" />
                <Text style={styles.productName}>{item.title}</Text>
                <Text style={styles.productOldPrice}>
                  {currencyFormatter.format(item.price * 1.2)}
                </Text>
                <Text style={styles.productPrice}>{currencyFormatter.format(item.price)}</Text>
                <TouchableOpacity style={styles.productButton} onPress={() => openProductLink(item)}>
                  <Text style={styles.productButtonText}>Comprar</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.promoCard}>
          <Image source={PromoImage} style={styles.promoGraphic} resizeMode="contain" />
          <Text style={styles.promoTitle}>Crie a sua conta e receba novidades no seu e-mail</Text>
          <Text style={styles.promoText}>Favoritas, ofertas recomendadas personalizadas e mais!</Text>
          <TouchableOpacity style={styles.promoButton}>
            <Text style={styles.promoButtonText}>Comprar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sorteios ativos</Text>
          <Text style={styles.sectionSubtitle}>Participe dos nossos sorteios e concorra a premios incriveis.</Text>

          <View style={styles.raffleCard}>
            <Image source={RaffleImage} style={styles.raffleImage} resizeMode="cover" />
            <View style={styles.raffleBody}>
              <View style={styles.raffleTagRow}>
                <View style={styles.raffleTag}><Text style={styles.raffleTagText}>Cadastrar-se</Text></View>
                <View style={[styles.raffleTag, styles.raffleTagAlt]}><Text style={styles.raffleTagTextAlt}>Gratis</Text></View>
              </View>
              <Text style={styles.raffleTitle}>iPhone 15 Pro Max 1TB</Text>
              <Text style={styles.raffleDesc}>O maior premio do mes esta chegando! Nao perca sua chance.</Text>
              <View style={styles.raffleFooter}>
                <TouchableOpacity style={styles.raffleTimer}>
                  <Text style={styles.raffleTimerText}>Tempo restante</Text>
                </TouchableOpacity>
                <Text style={styles.raffleTime}>41d e 17H</Text>
              </View>
              <TouchableOpacity style={styles.raffleButton}>
                <Text style={styles.raffleButtonText}>Participar</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.raffleGrid}>
            {[1, 2, 3, 4].map((item) => (
              <View key={item} style={styles.raffleMini}>
                <View style={styles.raffleMiniHeader}>
                  <View style={styles.raffleMiniTag}><Text style={styles.raffleMiniTagText}>Gratis</Text></View>
                  <View style={styles.raffleMiniPrice}><Text style={styles.raffleMiniPriceText}>R$ 200</Text></View>
                </View>
                <Text style={styles.raffleMiniTitle}>Vale compras no Mercado</Text>
                <Text style={styles.raffleMiniSubtitle}>Magazine Luiza</Text>
                <TouchableOpacity style={styles.raffleMiniButton}>
                  <Text style={styles.raffleMiniButtonText}>Participar</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionAlt}>
          <Text style={styles.sectionTitleAlt}>Voce tambem pode gostar</Text>
          <Text style={styles.sectionSubtitleAlt}>Ofertas selecionadas para voce economizar mais e descobrir</Text>
          <View style={styles.productRow}>
            {!offersStatus.loading && !offersStatus.error && recommendedProducts.map((item) => (
              <View key={`rec-${item.id}`} style={styles.productCard}>
                <Image source={getProductImage(item)} style={styles.productImage} resizeMode="cover" />
                <Text style={styles.productName}>{item.title}</Text>
                <Text style={styles.productOldPrice}>
                  {currencyFormatter.format(item.price * 1.2)}
                </Text>
                <Text style={styles.productPrice}>{currencyFormatter.format(item.price)}</Text>
                <TouchableOpacity style={styles.productButton} onPress={() => openProductLink(item)}>
                  <Text style={styles.productButtonText}>Comprar</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.newsletter}>
          <Text style={styles.newsletterTitle}>Assine a nossa Newsletter</Text>
          <Text style={styles.newsletterText}>O melhores cupons todos os dias no seu melhor e-mail.</Text>
          <TextInput style={styles.newsletterInput} placeholder="Seu melhor e-mail" placeholderTextColor="#9ca3af" />
          <TouchableOpacity style={styles.newsletterButton}>
            <Text style={styles.newsletterButtonText}>Cadastrar</Text>
          </TouchableOpacity>
          <View style={styles.newsletterAgree}>
            <View style={styles.checkbox} />
            <Text style={styles.newsletterAgreeText}>Ao cadastrar, eu concordo com a Politica de privacidade e com os Termos de uso da NewPay.</Text>
          </View>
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
  content: { paddingBottom: 40, backgroundColor: '#fff' },
  heroBanner: {
    width: '100%',
    aspectRatio: 359 / 200,
    marginTop: 0,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 8,
    marginBottom: 6,
  },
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
  heroSmall: { color: '#fff', fontSize: 11, letterSpacing: 2 },
  heroBig: { color: '#fff', fontSize: 52, fontWeight: '800' },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 6,
    marginBottom: 6,
  },
  filterChip: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  filterActive: { backgroundColor: '#fff3ea', borderColor: '#ff6a2a' },
  filterText: { fontSize: 10, color: '#111', fontWeight: '600' },
  filterTextActive: { color: '#ff6a2a', fontWeight: '700' },
  section: { paddingHorizontal: 16, paddingTop: 10 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { flex: 1, fontSize: 13, fontWeight: '700', color: '#111', textAlign: 'center' },
  sectionDots: { flexDirection: 'row', gap: 6 },
  sectionSubtitle: {
    fontSize: 10,
    color: '#6b7280',
    marginTop: 4,
    marginBottom: 14,
    textAlign: 'center',
  },
  couponCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  couponHeader: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  couponInfo: { flex: 1 },
  couponStore: { fontSize: 10, color: '#9ca3af' },
  couponTitle: { fontSize: 10, fontWeight: '600', color: '#111' },
  couponTime: { fontSize: 10, color: '#9ca3af' },
  couponDiscount: { fontSize: 14, fontWeight: '800', color: '#ff6a2a', marginTop: 8 },
  couponButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#f3f4f6',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  couponButtonText: { fontSize: 10, color: '#111' },
  sectionAlt: { paddingHorizontal: 16, paddingTop: 18 },
  sectionTitleAlt: { fontSize: 13, fontWeight: '700', color: '#111' },
  sectionSubtitleAlt: { fontSize: 10, color: '#6b7280', marginTop: 4, marginBottom: 10 },
  productRow: { flexDirection: 'row', gap: 12 },
  productCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  productImage: { height: 80, borderRadius: 10, backgroundColor: '#f3f4f6', marginBottom: 8, width: '100%' },
  productName: { fontSize: 10, fontWeight: '600', color: '#111' },
  productOldPrice: { fontSize: 9, color: '#9ca3af', textDecorationLine: 'line-through' },
  productPrice: { fontSize: 12, fontWeight: '700', color: '#111', marginTop: 2 },
  productButton: {
    marginTop: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff6a2a',
    paddingVertical: 4,
    alignItems: 'center',
  },
  productButtonText: { fontSize: 10, color: '#ff6a2a', fontWeight: '700' },
  promoCard: {
    marginTop: 18,
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#ff8a5c',
    alignItems: 'center',
  },
  promoGraphic: {
    width: 110,
    height: 110,
    marginBottom: 12,
  },
  promoTitle: { fontSize: 12, fontWeight: '700', color: '#fff', textAlign: 'center' },
  promoText: { fontSize: 10, color: '#fff', textAlign: 'center', marginTop: 6 },
  promoButton: {
    marginTop: 10,
    backgroundColor: '#1f2937',
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  promoButtonText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  raffleCard: {
    marginTop: 12,
    backgroundColor: '#fff',
    borderRadius: 14,
    overflow: 'hidden',
  },
  raffleImage: { height: 140, backgroundColor: '#111', width: '100%' },
  raffleBody: { padding: 12 },
  raffleTagRow: { flexDirection: 'row', gap: 6, marginBottom: 6 },
  raffleTag: { backgroundColor: '#ff6a2a', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  raffleTagAlt: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ff6a2a' },
  raffleTagText: { color: '#fff', fontSize: 9 },
  raffleTagTextAlt: { color: '#ff6a2a', fontSize: 9 },
  raffleTitle: { fontSize: 12, fontWeight: '700', color: '#111' },
  raffleDesc: { fontSize: 10, color: '#6b7280', marginTop: 4 },
  raffleFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  raffleTimer: { backgroundColor: '#fff4ee', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 10 },
  raffleTimerText: { fontSize: 9, color: '#ff6a2a' },
  raffleTime: { fontSize: 12, fontWeight: '700', color: '#ff6a2a' },
  raffleButton: {
    marginTop: 10,
    backgroundColor: '#ff6a2a',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  raffleButtonText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  raffleGrid: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  raffleMini: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  raffleMiniHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  raffleMiniTag: { backgroundColor: '#ff6a2a', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  raffleMiniTagText: { color: '#fff', fontSize: 8 },
  raffleMiniPrice: { backgroundColor: '#fff4ee', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  raffleMiniPriceText: { color: '#ff6a2a', fontSize: 8, fontWeight: '700' },
  raffleMiniTitle: { fontSize: 10, fontWeight: '700', color: '#111' },
  raffleMiniSubtitle: { fontSize: 9, color: '#9ca3af', marginBottom: 6 },
  raffleMiniButton: { borderRadius: 8, borderWidth: 1, borderColor: '#ff6a2a', paddingVertical: 4, alignItems: 'center' },
  raffleMiniButtonText: { fontSize: 9, color: '#ff6a2a', fontWeight: '700' },
  newsletter: {
    marginTop: 18,
    marginHorizontal: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  newsletterTitle: { fontSize: 12, fontWeight: '700', color: '#111' },
  newsletterText: { fontSize: 10, color: '#6b7280', marginTop: 6, marginBottom: 10 },
  newsletterInput: {
    height: 36,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 10,
    backgroundColor: '#fff',
  },
  newsletterButton: {
    marginTop: 10,
    backgroundColor: '#ff6a2a',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  newsletterButtonText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  newsletterAgree: { marginTop: 10, flexDirection: 'row', gap: 8 },
  checkbox: { width: 14, height: 14, borderRadius: 3, borderWidth: 1, borderColor: '#e5e7eb' },
  newsletterAgreeText: { flex: 1, fontSize: 9, color: '#9ca3af' },
});
