import React, { useEffect, useState } from "react";
import { View, Text, Button, Image } from "react-native";
import logo from "../../../assets/logo.png";
import { styles } from "./styles";
import { Divider } from "../Divider";
import { CAR_ASSETS_BASE_URL } from "../../constants/car";
import { BuyButton } from "../BuyButton";
import { CarModel } from "./props";
import { handleNextItem, handlePrevItem, loadCardData } from "./actions";

export function CardView() {
  const [carData, setCarData] = useState<CarModel | null>(null);

  useEffect(() => {
    (async () => {
      await loadCardData(1, setCarData);
    })();
  }, []);

  const renderLogoBox = () => {
    return (
      <View style={styles.logoContainer}>
        <Image style={styles.imageLogo} source={logo} />
      </View>
    );
  };

  const renderCarDetails = () => {
    return (
      <View style={{ alignItems: "center" }}>
        <Text style={styles.carBrand}>Lamborguini</Text>
        <Text style={styles.carName}>{carData?.carName}</Text>
      </View>
    );
  };

  const renderCarImage = () => {
    return (
      <Image
        style={styles.image}
        source={{
          uri: `${CAR_ASSETS_BASE_URL}${carData?.id}.png`,
        }}
      />
    );
  };

  const renderPriceControls = () => {
    return (
      <View style={styles.priceLabelControls}>
        <Button
          title="<"
          color={"#01A6B3"}
          onPress={() => {
            handlePrevItem(carData, setCarData);
          }}
        />

        <Text style={styles.priceLabel}>Valor: {carData?.price}</Text>

        <Button
          title=">"
          color={"#01A6B3"}
          onPress={() => {
            handleNextItem(carData, setCarData);
          }}
        />
      </View>
    );
  };

  return (
    <View style={styles.imageContainer}>
      {renderLogoBox()}
      <Divider />
      {renderCarDetails()}
      {renderCarImage()}
      <Divider />
      <BuyButton />
      {renderPriceControls()}
    </View>
  );
}
