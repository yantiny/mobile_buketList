import { useLocalSearchParams } from "expo-router";
import { View, Text } from "react-native";
import { useBuketStore } from "../../../store/useBuketStore";

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  const buket = useBuketStore((state) => state.getBuketById(Number(id)));

  if (!buket) return <Text>Buket tidak ditemukan</Text>;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>{buket.title}</Text>
      <Text>Kategori: {buket.category}</Text>
      <Text>Harga: Rp {buket.price}</Text>
      <Text>Status: {buket.purchased ? "Sudah dibeli ✅" : "Belum ❌"}</Text>
    </View>
  );
}
