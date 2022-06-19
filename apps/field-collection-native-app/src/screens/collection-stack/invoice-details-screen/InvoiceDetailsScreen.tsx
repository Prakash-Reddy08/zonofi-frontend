import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CollectionStackNavProps } from '../../../navigation';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
import LinearGradient from 'react-native-linear-gradient';
import {
  colors,
  GradientBorderCard,
  IconInfoCard,
  RoundedGradientIcon,
} from '@zonofi/field-collection-design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import { fontConfig } from '@zonofi/design-system';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

export const InvoiceDetailsScreen: React.FC<
  CollectionStackNavProps<'InvoiceDetailsScreen'>
> = ({ route, navigation }) => {
  return (
    <LinearGradient
      colors={Object.values(colors.backgroundLinearGradient)}
      style={styles.container}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <IconInfoCard
          header={'₹12,400'}
          subheader={'Total Outstanding'}
          iconName="document-text-outline"
          iconType="ionicon"
          containerStyle={{
            backgroundColor: colors.charlestonGrey.color,
            justifyContent: 'space-between',
            flex: 1,
            paddingVertical: 15,
            paddingHorizontal: 10,
            marginRight: 10,
            borderRadius: 10,
          }}
        />
        <IconInfoCard
          header={'₹3,200'}
          headerColor={'#C53544'}
          subheader={'Over Due'}
          iconName="document-text-outline"
          iconType="ionicon"
          containerStyle={{
            backgroundColor: colors.charlestonGrey.color,
            paddingVertical: 15,
            paddingHorizontal: 10,
            borderRadius: 10,
            flex: 1,
            justifyContent: 'space-between',
          }}
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          backgroundColor: colors.charlestonGrey.color,
          paddingHorizontal: 20,
          paddingVertical: 12,
          borderRadius: 10,
          marginTop: 10,
        }}
      >
        <Text
          style={{
            ...fontConfig.default.circularStdRegular,
            fontSize: 14,
            color: colors.white.color,
            // flex: 1,
            // flexWrap: 'wrap',
            flexShrink: 1,
          }}
        >
          {Strings.LAST_PAID_INVOICE.replace('X', moment().format('Do MMM'))
            .replace('Y', '4000')
            .replace('Z', '112225567')}
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: colors.arsenic.color,
            paddingHorizontal: 30,
            paddingVertical: 10,
            borderRadius: 6,
          }}
        >
          <Text
            style={{
              ...fontConfig.default.circularStdRegular,
              fontSize: 14,
              color: colors.white.color,
            }}
          >
            {Strings.VIEW}
          </Text>
        </TouchableOpacity>
      </View>

      <GradientBorderCard
        firstColor={colors.redVioletLinearGradient.firstColor}
        secondColor={colors.redVioletLinearGradient.secondColor}
        borderRadius={10}
        borderWidth={1.5}
        innerCardStyle={{ flexDirection: 'column' }}
        outerCardStyle={{ marginVertical: hp(2) }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View style={{ flexDirection: 'row' }}>
            <RoundedGradientIcon
              colors={Object.values(colors.mintTealBlueLinearGradient)}
              iconDetails={{
                iconColor: colors.white.color,
                iconName: 'coins',
                iconSize: 15,
                iconType: 'font-awesome5',
              }}
            />
            <View style={{ paddingLeft: 15 }}>
              <View
                style={{
                  backgroundColor: colors.mediumAquamarine.color,
                  paddingHorizontal: 12,
                  paddingVertical: 4,
                  borderRadius: 4,
                  // marginBottom: 6,
                }}
              >
                <Text
                  style={{
                    ...fontConfig.default.circularStdRegular,
                    fontSize: 12,
                    color: colors.white.color,
                  }}
                >
                  {'To Be Paid Now'}
                </Text>
              </View>
              <Text
                style={{
                  ...fontConfig.default.circularStdBold,
                  fontSize: 28,
                  color: colors.white.color,
                }}
              >
                {Strings.AMOUNT_RUPPES.replace('X', '4,000')}
              </Text>
            </View>
          </View>
          <TouchableOpacity>
            <Icon
              name="arrow-circle-right"
              type="font-awesome"
              color="white"
              size={40}
            />
          </TouchableOpacity>
        </View>

        <Divider
          style={{
            backgroundColor: colors.darkJungleGreen.color,
            height: 2,
            marginVertical: 12,
          }}
        />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'column' }}>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 12,
                color: colors.white.color,
              }}
            >
              {'Invoice Date'}
            </Text>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 18,
                color: colors.white.color,
              }}
            >
              {moment().format('Do MMM YY')}
            </Text>
          </View>
          <View style={{ flexDirection: 'column' }}>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 12,
                color: colors.white.color,
              }}
            >
              {'Invoice No.'}
            </Text>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 18,
                color: colors.white.color,
              }}
            >
              {'112225567'}
            </Text>
          </View>
          <View style={{ flexDirection: 'column' }}>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 12,
                color: colors.white.color,
              }}
            >
              {'Over Due In'}
            </Text>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 18,
                color: colors.white.color,
              }}
            >
              {'5 Days'}
            </Text>
          </View>
        </View>
      </GradientBorderCard>
      <GradientBorderCard
        firstColor={colors.redVioletLinearGradient.firstColor}
        secondColor={colors.redVioletLinearGradient.secondColor}
        borderRadius={10}
        borderWidth={0}
        innerCardStyle={{ flexDirection: 'column' }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View style={{ flexDirection: 'row' }}>
            <RoundedGradientIcon
              colors={Object.values(colors.mintTealBlueLinearGradient)}
              iconDetails={{
                iconColor: colors.white.color,
                iconName: 'coins',
                iconSize: 15,
                iconType: 'font-awesome5',
              }}
            />
            <View style={{ paddingLeft: 15 }}>
              <View
                style={{
                  backgroundColor: colors.mediumAquamarine.color,
                  paddingHorizontal: 12,
                  paddingVertical: 4,
                  borderRadius: 4,
                  // marginBottom: 6,
                }}
              >
                <Text
                  style={{
                    ...fontConfig.default.circularStdRegular,
                    fontSize: 12,
                    color: colors.white.color,
                  }}
                >
                  {'To Be Paid Now'}
                </Text>
              </View>
              <Text
                style={{
                  ...fontConfig.default.circularStdBold,
                  fontSize: 28,
                  color: colors.white.color,
                }}
              >
                {Strings.AMOUNT_RUPPES.replace('X', '4,000')}
              </Text>
            </View>
          </View>
          <TouchableOpacity>
            <Icon
              name="arrow-circle-right"
              type="font-awesome"
              color="white"
              size={40}
            />
          </TouchableOpacity>
        </View>

        <Divider
          style={{
            backgroundColor: colors.darkJungleGreen.color,
            height: 2,
            marginVertical: 12,
          }}
        />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'column' }}>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 12,
                color: colors.white.color,
              }}
            >
              {'Invoice Date'}
            </Text>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 18,
                color: colors.white.color,
              }}
            >
              {moment().format('Do MMM YY')}
            </Text>
          </View>
          <View style={{ flexDirection: 'column' }}>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 12,
                color: colors.white.color,
              }}
            >
              {'Invoice No.'}
            </Text>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 18,
                color: colors.white.color,
              }}
            >
              {'112225567'}
            </Text>
          </View>
          <View style={{ flexDirection: 'column' }}>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 12,
                color: colors.white.color,
              }}
            >
              {'Over Due In'}
            </Text>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                fontSize: 18,
                color: colors.white.color,
              }}
            >
              {'5 Days'}
            </Text>
          </View>
        </View>
      </GradientBorderCard>

      <View style={{ backgroundColor: colors.darkTintedGrey.color }}>
        <TouchableOpacity>
          <LinearGradient
            colors={Object.values(colors.redVioletLinearGradient)}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 1 }}
          >
            <Text
              style={{ ...fontConfig.default.circularStdBold, fontSize: 18 }}
            >
              {Strings.COLLECT_PAYMENT}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'column', paddingHorizontal: wp(3) },
});
