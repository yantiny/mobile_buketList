import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Image,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import Toast from "react-native-toast-message";
import { useRouter } from "expo-router";
import { useBuketStore } from "../store/useBuketStore";
import { useState } from "react";

interface FormData {
  title: string;
  category: string;
  price: string;
  image: string;
}

export default function AddBuket() {
  const router = useRouter();
  const addBuket = useBuketStore((state) => state.addBuket);
  const [previewImage, setPreviewImage] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    if (!data.title || !data.category || !data.price || !data.image) {
      Toast.show({
        type: "error",
        text1: "Kolom tidak boleh kosong!",
        text2: "Lengkapi semua field terlebih dahulu 🔥",
      });
      return;
    }

    const newBuket = {
      id: Date.now(),
      title: data.title,
      category: data.category,
      price: Number(data.price),
      image: data.image,
      purchased: false,
    };

    addBuket(newBuket);

    Toast.show({
      type: "success",
      text1: "Buket berhasil ditambahkan ✅",
    });

    setTimeout(() => router.push("/"), 900);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tambah Buket Baru 🌸</Text>

      {/* Nama Buket */}
      <Text style={styles.label}>Nama Buket</Text>
      <Controller
        control={control}
        name="title"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.title && styles.error]}
            placeholder="Contoh: Buket Mawar"
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.title && (
        <Text style={styles.errorText}>Nama buket wajib diisi!</Text>
      )}

      {/* Kategori */}
      <Text style={styles.label}>Kategori (S/M/L)</Text>
      <Controller
        control={control}
        name="category"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.category && styles.error]}
            placeholder="S/M/L"
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.category && (
        <Text style={styles.errorText}>Kategori wajib diisi!</Text>
      )}

      {/* Harga */}
      <Text style={styles.label}>Harga</Text>
      <Controller
        control={control}
        name="price"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.price && styles.error]}
            placeholder="25000"
            keyboardType="numeric"
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.price && <Text style={styles.errorText}>Harga wajib diisi!</Text>}

      {/* Link Gambar */}
      <Text style={styles.label}>Link Gambar</Text>
      <Controller
        control={control}
        name="image"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.image && styles.error]}
            placeholder="https://contoh.jpg"
            onChangeText={(text) => {
              onChange(text);
              setPreviewImage(text);
            }}
            value={value}
          />
        )}
      />
      {errors.image && (
        <Text style={styles.errorText}>Link gambar wajib diisi!</Text>
      )}

      {/* ✅ Preview Gambar */}
      {previewImage !== "" && (
        <Image
          source={{ uri: previewImage }}
          style={styles.previewImage}
          resizeMode="cover"
        />
      )}

      <Pressable style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Simpan Buket ✅</Text>
      </Pressable>

      <Toast />
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
  input: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "#999",
  },
  error: {
    borderColor: "red",
  },
  errorText: {
    fontSize: 12,
    color: "red",
    marginTop: -6,
    marginBottom: 6,
    marginLeft: 4,
  },
  previewImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#0a7ea4",
    padding: 15,
    alignItems: "center",
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
});
