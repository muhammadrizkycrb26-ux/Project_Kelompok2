import baseStyles from "../../styles/screens/index.styles";
import { useDarkMode, useThemedStyles } from "@/data/theme-store";
import { useCurrentUser } from "@/data/auth";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { ActivityIndicator } from "react-native";
import { loadServices, useServiceStatus } from "@/data/catalog-store";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

// ✅ 1. `services` tidak diimpor lagi dari sini, diganti hook di bawah
import { getServicePriceLabel } from "@/data/services";
import { useServices } from "@/data/catalog-store";
import RecommendationSection from "@/components/recommendation-section";

const COLORS = {
  background: "#F7F4EF",
  dark: "#242321",
  orange: "#F59A38",
  muted: "#8C8781",
  white: "#FFFFFF",
  softOrange: "#F5E7D9",
};

const categories = ["Semua", "Haircut", "Treatment", "Coloring", "Styling"];

export default function HomeScreen() {
  // ✅ 2. ambil layanan dari store (ikut berubah kalau admin CRUD)
  const styles = useThemedStyles(baseStyles);
  const darkMode = useDarkMode();
  const services = useServices();
  const currentUser = useCurrentUser();
  // sama persis dengan logika avatar di halaman Profil
  const initial = currentUser?.name.trim().charAt(0).toUpperCase() || "U";
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const { loading, error } = useServiceStatus();

  {
    loading && services.length === 0 ? (
      <ActivityIndicator size="large" style={{ marginVertical: 24 }} />
    ) : error ? (
      <View style={{ padding: 16 }}>
        <Text>{error}</Text>
        <Pressable onPress={() => void loadServices()}>
          <Text>Coba lagi</Text>
        </Pressable>
      </View>
    ) : null;
  }

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesCategory =
        selectedCategory === "Semua" || service.category === selectedCategory;

      const matchesSearch =
        service.name.toLowerCase().includes(search.toLowerCase()) ||
        service.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory, services]); // ✅ 3. tambah `services`

  return (
    <View style={styles.container}>
      <StatusBar style={darkMode ? "light" : "dark"} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>WELCOME TO</Text>
            <Text style={styles.logo}>Corte Barbershop.</Text>
          </View>

          <Pressable
            style={styles.avatar}
            onPress={() => router.push("/profile")}
          >
            <Text style={styles.avatarText}>{initial}</Text>
          </Pressable>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroLabel}>YOUR STYLE, YOUR RULES</Text>

          <Text style={styles.heroTitle}>Look sharp.{"\n"}Feel confident.</Text>

          <Text style={styles.heroDescription}>
            Temukan layanan grooming yang sesuai dengan gaya kamu.
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={() => router.push("/booking")}
          >
            <Text style={styles.primaryButtonText}>Booking Sekarang →</Text>
          </Pressable>

          <Text style={styles.heroNote}>GROOMING • STYLE • CONFIDENCE</Text>
        </View>

        <View style={styles.hoursCard}>
          <View style={styles.clockIcon}>
            <Text style={styles.clockText}>◷</Text>
          </View>

          <View style={styles.hoursInfo}>
            <Text style={styles.cardTitle}>Jam Operasional</Text>
            <Text style={styles.mutedText}>Setiap hari · 09.00–21.00</Text>
          </View>

          <View style={styles.openBadge}>
            <Text style={styles.openText}>OPEN</Text>
          </View>
        </View>

        {/* Rekomendasi Untuk Kamu (Fitur AI K5) */}
        <RecommendationSection />

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Layanan Kami</Text>
            <Text style={styles.mutedText}>
              Rawat diri, tampil percaya diri.
            </Text>
          </View>

          <Text style={styles.serviceCount}>{services.length} layanan</Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Cari layanan grooming..."
            placeholderTextColor={COLORS.muted}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.serviceList}>
          {filteredServices.map((service) => (
            <Pressable
              key={service.id}
              style={styles.serviceCard}
              onPress={() =>
                router.push({
                  pathname: "/booking",
                  params: { serviceId: service.id },
                })
              }
            >
              <Image
                source={{ uri: service.image }}
                style={styles.serviceImage}
                resizeMode="cover"
              />

              <View style={styles.serviceInfo}>
                <Text style={styles.serviceCategory}>
                  {service.category.toUpperCase()}
                </Text>

                <Text style={styles.cardTitle}>{service.name}</Text>

                <Text style={styles.mutedText}>{service.description}</Text>

                <Text style={styles.price}>
                  {getServicePriceLabel(service)}
                </Text>
              </View>

              <View style={styles.arrowCircle}>
                <Text style={styles.arrowText}>›</Text>
              </View>
            </Pressable>
          ))}

          {filteredServices.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Layanan tidak ditemukan</Text>
              <Text style={styles.mutedText}>
                Coba kata kunci atau kategori lain.
              </Text>
            </View>
          )}
        </View>

        <Pressable
          style={styles.shopBanner}
          onPress={() => router.push("/shop")}
        >
          <View style={styles.shopBannerText}>
            <Text style={styles.shopBannerLabel}>GROOMING ESSENTIALS</Text>
            <Text style={styles.shopBannerTitle}>Lengkapi gaya kamu.</Text>
            <Text style={styles.shopBannerDescription}>
              Temukan produk perawatan rambut favoritmu.
            </Text>
            <Text style={styles.shopLink}>Belanja sekarang →</Text>
          </View>
        </Pressable>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </View>
  );
}
