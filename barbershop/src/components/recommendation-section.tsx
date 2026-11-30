import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View, FlatList } from "react-native";

import { useProducts, useServices } from "@/data/catalog-store";
import { useCurrentUser } from "@/data/auth";
import { useOrders } from "@/data/orders-store";
import { formatRupiah } from "@/data/products";
import { getServicePriceLabel } from "@/data/services";
import { useThemedStyles } from "@/data/theme-store";
import { buatRekomendasi, type HasilRekom, type Kandidat } from "@/lib/ai/recommender-service";

export default function RecommendationSection() {
  const styles = useThemedStyles(baseStyles);
  const orders = useOrders();
  const user = useCurrentUser();
  const userId = user?.id ?? null;
  const services = useServices();
  const products = useProducts();

  const [hasil, setHasil] = useState<HasilRekom | null>(null);
  const [galat, setGalat] = useState<string | null>(null);
  const [memuat, setMemuat] = useState(true);

  // Riwayat = layanan yang pernah di-booking + produk yang pernah dibeli (tanpa yang dibatalkan)
  const riwayat = useMemo(
    () =>
      orders
        .filter((o) => o.status !== "Batal")
        .flatMap((o) => (o.type === "booking" ? [o.serviceName] : o.items.map((i) => i.name))),
    [orders],
  );
  const katalog = useMemo<Kandidat[]>(
    () => [
      ...services.map((s) => ({ nama: s.name, jenis: "layanan" as const })),
      ...products.filter((p) => p.stock > 0).map((p) => ({ nama: p.name, jenis: "produk" as const })),
    ],
    [services, products],
  );

  // Kunci string supaya efek hanya jalan saat isinya benar-benar berubah
  const kunciRiwayat = riwayat.join("|");
  const kunciKatalog = katalog.map((k) => `${k.jenis}:${k.nama}`).join("|");

  useEffect(() => {
    if (katalog.length === 0) return; // katalog belum termuat
    let batal = false;
    setMemuat(true);
    setGalat(null);
    buatRekomendasi(userId, riwayat, katalog, 5)
      .then((h) => !batal && setHasil(h))
      .catch((e) => !batal && setGalat(e instanceof Error ? e.message : "Gagal membuat rekomendasi"))
      .finally(() => !batal && setMemuat(false));
    return () => {
      batal = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, kunciRiwayat, kunciKatalog]);

  const layananByNama = useMemo(() => new Map(services.map((x) => [x.name.trim().toLowerCase(), x])), [services]);
  const produkByNama = useMemo(() => new Map(products.map((x) => [x.name.trim().toLowerCase(), x])), [products]);

  if (katalog.length === 0) return null;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Rekomendasi Untuk Kamu</Text>
      <Text style={styles.sub}>Layanan dan produk yang cocok dengan gayamu.</Text>

      {memuat ? (
        <ActivityIndicator style={{ marginVertical: 20 }} />
      ) : galat ? (
        <Text style={styles.sub}>{galat}</Text>
      ) : hasil && hasil.hasil.length > 0 ? (
        <>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={hasil.hasil}
            keyExtractor={(item) => item.slug}
            contentContainerStyle={styles.list}
            renderItem={({ item: r }) => {
              const kunci = r.nama.trim().toLowerCase();
              const svc = r.jenis === "layanan" ? layananByNama.get(kunci) : undefined;
              const prd = r.jenis === "produk" ? produkByNama.get(kunci) : undefined;
              const harga = svc ? getServicePriceLabel(svc) : prd ? formatRupiah(prd.price) : "";
              const gambar = svc?.image ?? prd?.image;
              const emoji = prd?.emoji ?? "";
              
              return (
                <Pressable
                  style={styles.card}
                  onPress={() =>
                    svc ? router.push({ pathname: "/booking", params: { serviceId: svc.id } }) : router.push("/shop")
                  }
                >
                  {gambar ? (
                    <Image source={{ uri: gambar }} style={styles.image} resizeMode="cover" />
                  ) : (
                    <View style={[styles.image, styles.imageEmpty]}>
                      <Text style={{ fontSize: 28 }}>{emoji || "✂️"}</Text>
                    </View>
                  )}
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{r.jenis === "layanan" ? "LAYANAN" : "PRODUK"}</Text>
                  </View>
                  <Text style={styles.name} numberOfLines={2}>
                    {r.nama}
                  </Text>
                  {harga ? <Text style={styles.price}>{harga}</Text> : null}
                </Pressable>
              );
            }}
          />
          
          {/* Label sumber ditampilkan APA ADANYA dari service */}
          <Text style={styles.note}>ⓘ {hasil.catatan}</Text>
          {hasil.sumber === "tflite" && hasil.precision !== null && hasil.recall !== null ? (
            <Text style={styles.note}>
              Kualitas model (data uji): Precision@5 {hasil.precision.toFixed(2)} · Recall@5 {hasil.recall.toFixed(2)}
            </Text>
          ) : null}
        </>
      ) : (
        <Text style={styles.sub}>
          Kamu sudah mencoba semua yang bisa kami rekomendasikan. Cek layanan dan produk lainnya di bawah.
        </Text>
      )}
    </View>
  );
}

const COLORS = {
  dark: "#242321",
  orange: "#F59A38",
  muted: "#8C8781",
  white: "#FFFFFF",
  softOrange: "#F5E7D9",
  border: "#EAE4DC",
};

const baseStyles = StyleSheet.create({
  wrapper: { paddingHorizontal: 24, marginBottom: 20 },
  title: { fontSize: 18, fontWeight: "800", color: COLORS.dark },
  sub: { fontSize: 12, color: COLORS.muted, marginTop: 4 },
  list: { gap: 12, paddingTop: 14, paddingBottom: 4 },
  card: {
    width: 150,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 10,
  },
  image: { width: "100%", height: 90, borderRadius: 12 },
  imageEmpty: { backgroundColor: COLORS.softOrange, alignItems: "center", justifyContent: "center" },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.softOrange,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 10,
  },
  badgeText: { fontSize: 9, fontWeight: "800", letterSpacing: 1, color: COLORS.orange },
  name: { fontSize: 14, fontWeight: "700", color: COLORS.dark, marginTop: 6 },
  price: { fontSize: 12, fontWeight: "700", color: COLORS.orange, marginTop: 4 },
  note: { fontSize: 11, color: COLORS.muted, marginTop: 10 },
});