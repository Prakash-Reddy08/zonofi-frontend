import { CartButton } from '@zonofi/seller-design-system';
import {
  Avatar,
  Button,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';

export const PrincipalCard = () => {
  const { theme } = useContext(ThemeContext);

  const MiniCard: React.FC<{ type: string; key: number }> = ({ type, key }) => {
    const [isHovered, setIsHovered] = useState(false);
    const handleMouseEnter = () => {
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };
    return (
      <TouchableOpacity
        key={key}
        activeOpacity={1}
        style={[styles.miniCard, isHovered && styles.hoverMiniCard]}
        onFocus={handleMouseEnter}
        onBlur={handleMouseLeave}
      >
        <View style={{ width: '70%' }}>
          <Text style={{ ...theme.fontConfig.semiBold, fontSize: 12 }}>12</Text>
          <Text
            style={{
              fontSize: 10,
              color: isHovered ? colors.steelBlue.color : colors.gray.primary,
              textDecorationLine: isHovered ? 'underline' : 'none',
            }}
          >
            {type}
          </Text>
        </View>
        <Icon
          type={'antdesign'}
          name={'filetext1'}
          color={colors.grey.color}
          size={16}
        />
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.flexRow,
          styles.justifyContentBetween,
          styles.padHorizontal10,
          { height: '25%' },
        ]}
      >
        <View style={[styles.flexRow, { width: '60%' }]}>
          <Avatar title={'Sridhar'} size={40} />
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 20,
              paddingLeft: 10,
            }}
          >
            Sun Pharma
          </Text>
        </View>
        <View
          style={[
            styles.flexRow,
            styles.justifyContentBetween,
            { width: '30%' },
          ]}
        >
          <Icon
            type={'material-community'}
            name={'bell-outline'}
            size={32}
            color={'#DFE0E0'}
          />
          {/* cart icon */}
          <CartButton isLoading={false} />
        </View>
      </View>
      {/* ledger strip */}
      <View style={styles.ledgerStrip}>
        <View style={styles.flexRow}>
          <Text
            style={{
              ...theme.fontConfig.regular,
              color: colors.eerieBlack.teritiary,
              fontSize: 16,
            }}
          >
            To Pay:{' '}
          </Text>
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              color: colors.persianRed.color,
              fontSize: 16,
            }}
          >
            {getFormattedAmount(20000)}
          </Text>
        </View>
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.linkText}> View Ledger</Text>
        </TouchableOpacity>
      </View>
      <View
        style={[
          styles.justifyContentBetween,
          styles.padding20,
          { height: '60%' },
        ]}
      >
        <View style={[styles.flexRow, { justifyContent: 'space-between' }]}>
          {['Order Placed', 'Credit Notes Issued', 'Active Schemes'].map(
            (type, index) => (
              <MiniCard type={type} key={index} />
            )
          )}
        </View>
        {/* bottom button */}
        <View
          style={[styles.flexRow, styles.justifyContentBetween, { height: 40 }]}
        >
          <Button
            onPress={() => {}}
            variant={'plain'}
            text={'View Invoices'}
            gradientColors={Object.values(theme.gradientFilter)}
            plainColor={colors.zonoWhite.color}
            style={{
              width: 170,
              height: '100%',
              borderRadius: 4,
              justifyContent: 'center',
              borderColor: '#4481B433',
              borderWidth: 1,
            }}
            textStyle={[
              {
                fontSize: 16,
                textAlign: 'center',
              },
              {
                ...theme.fontConfig.bold,
                color: colors.steelBlue.color,
              },
            ]}
          />
          <Button
            onPress={() => {}}
            variant={'gradient'}
            text={'Place Order'}
            gradientColors={Object.values(theme.gradientFilter)}
            plainColor={colors.zonoWhite.color}
            // outerStyle={{ marginVertical: 8 }}
            style={{
              width: 170,
              height: '100%',
              justifyContent: 'center',
              borderRadius: 4,
            }}
            textStyle={[
              {
                fontSize: 16,
                textAlign: 'center',
              },
              {
                ...theme.fontConfig.bold,
                color: colors.zonoWhite.color,
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
  },
  justifyContentBetween: {
    justifyContent: 'space-between',
  },
  alignCenter: {
    alignItems: 'center',
  },
  padHorizontal10: {
    paddingHorizontal: 10,
  },
  padding20: {
    padding: 20,
  },
  container: {
    width: '30%',
    height: 300,
    paddingTop: 20,
    backgroundColor: colors.zonoWhite.color,
    borderWidth: 1,
    borderColor: '#C9CCD6CC',
    borderRadius: 8,
  },
  ledgerStrip: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '15%',
    backgroundColor: colors.lightGoldenrodYellow.color,
  },
  ledgerNumber: {
    height: 16,
    color: colors.persianRed.color,
  },
  linkText: {
    // text-align: right;
    fontSize: 16,
    textDecorationLine: 'underline',
    color: colors.steelBlue.color,
  },
  miniCard: {
    width: 110,
    height: 70,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderColor: '#DFE0E080',
    borderWidth: 1,
    borderRadius: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.14,
    shadowRadius: 6,
  },
  hoverMiniCard: {
    borderColor: '#4481B480',
  },
});

/*
width: 16px;
height: 19px;

text-align: left;
font: normal normal bold 14px/12px Segoe UI;
letter-spacing: 0px;
color: #1D1D22;
opacity: 1;


*/
