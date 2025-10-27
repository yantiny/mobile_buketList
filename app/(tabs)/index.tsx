import { Link } from "expo-router";
import { View, FlatList, Text, TouchableOpacity } from "react-native";
import { useBuketStore } from "../../store/useBuketStore";
import CardItem from "../../components/CardItem";

export default function HomeScreen() {
  const bukets = useBuketStore((state) => state.buketList);

  return (
    <View style={{ flex: 1, padding: 16, gap: 10 }}>
      <FlatList
        data={bukets}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CardItem item={item} />}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20, fontSize: 16 }}>
            Belum ada Buket 😢
          </Text>
        }
      />

      <Link href="/add" asChild>
        <TouchableOpacity
          style={{
            backgroundColor: "green",
            padding: 16,
            borderRadius: 8,
            marginTop: 10,
          }}
        >
          <Text
            style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}
          >
            Tambah Buket ➕
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
