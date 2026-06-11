import React from "react";
import { Image, Text, View } from "react-native";
import { styles } from "./BatLogoStyles";

export function BatLogo() {
  return (
    <>
      <Text style={styles.title}>BAT PASS GENERETOR</Text>
      <Image
        source={require("../../../assets/bat-logo.png")}
        style={{ resizeMode: "contain", height: 180 }}
      ></Image>
    </>
  );
}
