import Feather from "@expo/vector-icons/Feather";
import { StyleSheet, Text, View } from "react-native";
import Lanche from "/Users/aventureiromax/Desktop/react/meu-app/components/lanche.js";
export default function App() {
  return (
    <View style={css.container}>
      <View style={css.barraMenu}>
        <Text style={css.textoMenu}>Lista de Produtos</Text>
        <Feather name="search" size={24} color="white" />
      </View>

      <View style={css.listProd}>
        <Lanche />
        <Lanche />
        <Lanche />
        <Lanche />
        <Lanche />
        <Lanche />
        <Lanche />
        <Lanche />
        <Lanche />
      </View>
    </View>
  );
}

const css = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#cccccc",
  },
  barraMenu: {
    backgroundColor: "#000000",
    paddingHorizontal: 10,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  textoMenu: {
    fontSize: 25,
    color: "#FFFFFF",
    textAlign: "left",
    paddingHorizontal: 10,
  },

  listProd: {
    // backgroundColor:'#ff6500',
    borderWidth: "1",
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
  },
});
