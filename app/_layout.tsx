import { Stack } from "expo-router";
import { ThemeProvider } from "../theme/themeContext";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack
        screenOptions={{
          headerShown: false, // ✅ opsional biar tampilan bersih
        }}
      />

      {/* ✅ letakkan Toast di luar navigator */}
      <Toast />
    </ThemeProvider>
  );
}
