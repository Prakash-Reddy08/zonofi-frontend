import { colors, fontConfig } from '@zonofi/shared';

import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';


interface ImportDataHeaderProps {
  navigate: () => void;
}

export const OrderSummaryHeader: React.FC = () => {
    const theme = useTheme() as any;
    const { colors, fonts, fontSize } = theme;    

  return (
    <View style={styles.mainContainer}>
      <View style={styles.subViewContainer}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={'white'}
          size={32}
          style={styles.iconBack}
          onPress={() => window.history.back()}
        />
        <View>
          <TouchableOpacity>
            <Button
              uppercase={false}
              style={[styles.button]}
              onPress={() => {}}
            >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              Create Ticket
            </Text>
          </Button>
          </TouchableOpacity>
          <TouchableOpacity>
            <LinearGradient
                colors={['#49CCA0', '#00AA70']}
                start={{ y: 0.0, x: 0.0 }}
                end={{ y: 0.0, x: 1.0 }}
                style={styles.linearGradient}
            >
              <Text
                style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                ]}
                >
                    Add To Cart
               </Text>
              </LinearGradient>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.backgroundLinearGradient.firstColor,
    padding: 10,
  },
  subViewContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBack: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
    marginTop: -2,
  },
  linearGradient: {
    borderRadius: 5,
    marginTop: 10,
    position: 'absolute',
    bottom: 15,
    left: 0,
    right: 0,
    marginHorizontal: 30,
    justifyContent: 'center',
    // alignSelf: 'center',
  },
  button: {
    height: 56,
    borderRadius: 6,
  },
});

export default OrderSummaryHeader;
