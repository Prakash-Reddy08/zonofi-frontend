import React, { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-easy-icon";
import { ThemeContext } from "../contexts/ThemeContext";
import { fontConfig } from "@zonofi/shared";

/* eslint-disable-next-line */
export interface PlaceOrderProps {}

export function PlaceOrder(props: PlaceOrderProps) {
  const currentTheme = useContext(ThemeContext);
  const  { theme } = currentTheme;
    return (
    <TouchableOpacity
          // onPress={async () => {
          //     sendPostRequest(minOrderQty);
          //   }}
          >
            <Text
              style={{
                fontSize: 16,
                color: theme?.table.underline,
                ...fontConfig.default.medium,
              }}
            >
              Add to Cart
              <Icon
                type={'font-awesome'}
                name={'arrow-circle-right'}
                color={theme?.table.underline}
                size={12}
                style={styles.placeOrderIcon}
              />
            </Text>
        </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  placeOrderIcon: {
    marginLeft: 8,
    marginTop: 1,
  },
});


export default PlaceOrder;
 
