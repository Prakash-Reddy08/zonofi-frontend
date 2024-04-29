import { SVGS } from '@zonofi/commerce-design-system';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */
export interface DiscountPopUpProps {
  disable?: boolean;
  isPercent: boolean;
  setIsPercent?: (state: boolean) => void;
}

export const DiscountPopUp: React.FC<DiscountPopUpProps> = ({
  disable = false,
  isPercent,
  setIsPercent,
}) => {
  const displayIcon = (check: boolean) => {
    return check ? (
      <Icon
        type="material"
        name="check-circle"
        color={disable ? colors.mediumAquamarine.color : colors.jade.secondary}
        size={20}
      />
    ) : (
      <Icon
        type="material"
        name="circle"
        color={disable ? colors.cola.color : colors.chineseBlack.secondary}
        size={20}
      />
    );
  };

  return (
    <Popup
      trigger={
        <View style={styles.container}>
          <Text style={[styles.textWhite, styles.marginR3]}>
            {isPercent ? Strings.DISCOUNT_PERCENT : Strings.FIXED_VALUE}
          </Text>
          <img src={SVGS.DropDown} />
        </View>
      }
      position={'bottom right'}
      on={'click'}
      closeOnDocumentClick
    >
      <View
        style={[
          styles.dialogContainer,
          {
            backgroundColor: disable
              ? colors.onyx.color
              : colors.gunMetal.primary,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.item}
          onPress={() => setIsPercent && setIsPercent(true)}
          disabled={disable}
        >
          <Text style={styles.text}>{Strings.DISCOUNT_PERCENT}</Text>
          {displayIcon(isPercent)}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.item}
          onPress={() => setIsPercent && setIsPercent(false)}
          disabled={disable}
        >
          <Text style={styles.text}>{Strings.FIXED_VALUE}</Text>
          {displayIcon(!isPercent)}
        </TouchableOpacity>
      </View>
    </Popup>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  text: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  container: {
    paddingHorizontal: '1%',
    paddingVertical: '2%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  textWhite: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
  marginR3: { marginRight: '3%' },
  dialogContainer: {
    borderRadius: 8,
    paddingVertical: '5%',
    paddingHorizontal: '5%',
    width: '10vw',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '3%',
  },
});

export default DiscountPopUp;
