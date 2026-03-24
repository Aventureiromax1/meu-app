import { Image, StyleSheet, Text, View } from "react-native";

export default function Lanche({ nome, valor, image }) {
  return (
    <View style={css.lanche}>
      <Text>{nome}</Text>
      <Image source={image} style={css.imagemLanche} />
      <Text> R${valor}</Text>
    </View>
  );
}

const css = StyleSheet.create({
  imagemLanche: {
    width: 80,
    height: 80,
  },

  lanche: {
    backgroundColor: "#ffffff",
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 5,
    height: 125,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
});
