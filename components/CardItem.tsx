import { View, Text, Image, StyleSheet } from "react-native";

export default function CardItem({ item }: any) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>Rp {item.price}</Text>

        <Text style={styles.status}>
          Status:{" "}
          <Text style={{ color: item.purchased ? "green" : "red" }}>
            {item.purchased ? "Sudah Dibeli ✅" : "Belum Dibeli ❌"}
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#f2f2f2",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  price: {
    marginTop: 4,
    fontSize: 15,
  },
  status: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "500",
  },
});
