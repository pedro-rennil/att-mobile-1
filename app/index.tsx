import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

// Interfaces para Tipagem do Tema
interface ThemeColors {
  container: ViewStyle;
  card: ViewStyle;
  text: TextStyle;
  textSmall: TextStyle;
}

interface NewsItem {
  id: number;
  title: string;
  desc: string;
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  const news: NewsItem[] = [
    {
      id: 1,
      title: "Manutenção Preventiva",
      desc: "Elevador 2 ficará parado das 14h às 16h.",
    },
    {
      id: 2,
      title: "Previsão do Tempo",
      desc: "Sol com muitas nuvens. Máxima de 28°C.",
    },
    {
      id: 3,
      title: "Aviso de Condomínio",
      desc: "Reunião de moradores na próxima terça-feira.",
    },
    {
      id: 4,
      title: "Economia",
      desc: "Bolsa de valores fecha em alta de 1.2%.",
    },
  ];

  const theme: ThemeColors = isDarkMode ? darkTheme : lightTheme;

  return (
    <SafeAreaView style={[styles.container, theme.container]}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

      <View style={styles.header}>
        <Text style={[styles.title, theme.text]}>Painel Digital</Text>
        <View style={styles.row}>
          <Text style={theme.text}>{isDarkMode ? "Dark" : "Light"}</Text>
          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={isDarkMode ? "#f5dd4b" : "#f4f3f4"}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {news.map((item) => (
          <View key={item.id} style={[styles.card, theme.card]}>
            <Text style={[styles.cardTitle, theme.text]}>{item.title}</Text>
            <Text style={[styles.cardDesc, theme.textSmall]}>{item.desc}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

// Estilos Base
const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40 },
  header: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: 24, fontWeight: "bold" },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  scrollContent: { padding: 20 },
  card: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: { fontSize: 18, fontWeight: "700" },
  cardDesc: { fontSize: 14, marginTop: 6, lineHeight: 20 },
});

// Definição dos Temas Tipados
const lightTheme: ThemeColors = {
  container: { backgroundColor: "#F8F9FA" },
  card: { backgroundColor: "#FFFFFF" },
  text: { color: "#212529" },
  textSmall: { color: "#6C757D" },
};

const darkTheme: ThemeColors = {
  container: { backgroundColor: "#121212" },
  card: { backgroundColor: "#1E1E1E" },
  text: { color: "#FFFFFF" },
  textSmall: { color: "#A0A0A0" },
};
