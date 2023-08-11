import { Text, View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import { Strings } from '../constants';

interface SchemesInfoCardProps {
  item: number;
}

const ICON_SIZE_TRASH = 20;
const ICON_SIZE_PLUS = 22;
export const SchemesInfoCard: React.FC<SchemesInfoCardProps> = ({ item }) => {
  return (
    <ThreeVerticalSectionsCard
      firstSection={
        <View style={[globalStyles.flexColumn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              TMNQPKJNCKSN
            </Text>
          </View>
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              { color: colors['lightTheme'].crayolaBlue },
            ]}
          >
            Johnson baby shampoo 100ml
          </Text>
        </View>
      }
      secondSection={
        <View style={[globalStyles.flexColumn, globalStyles.mT10]}>
          <View style={[globalStyles.flexRowAlCenter]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <SVGS.SchemeCode />
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {Strings.SCHEME_CODE}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                125834
              </Text>
            </View>
            <Icon name="dot-single" type="entypo" color="black" />
            <View style={[globalStyles.flexRowAlCenter]}>
              <SVGS.MinQty />
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {Strings.MIN_QTY}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                60
              </Text>
            </View>
          </View>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT10]}>
            <SVGS.Calendar />
            <Text
              style={[
                globalStyles.poppinMedium12,
                globalStyles.mH4,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              3rd - 26th April 2023
            </Text>
          </View>
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.PTS}
            </Text>
            <Text
              style={[
                globalStyles.poppinSemiBold16,
                globalStyles.mL4,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              ₹283
            </Text>
          </View>
          {item === 2 ? (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceAr,
                globalStyles.borderRd4,
                {
                  borderStyle: 'solid',
                  borderWidth: 1,
                  borderColor: colors['lightTheme'].steelBlue,
                },
              ]}
            >
              <TouchableOpacity
                style={[
                  globalStyles.padding7,
                  globalStyles.borderRd4,
                  {
                    backgroundColor: colors['lightTheme'].red10Opacity,
                  },
                ]}
              >
                <Icon
                  name="trash-outline"
                  type="ionicon"
                  color={colors['lightTheme'].red}
                  size={ICON_SIZE_TRASH}
                />
              </TouchableOpacity>

              <View style={[globalStyles.pV7, globalStyles.pH13]}>
                <Text
                  style={[
                    globalStyles.poppinBold14,
                    {
                      color: colors['lightTheme'].textPrimary,
                    },
                  ]}
                >
                  50
                </Text>
              </View>
              <TouchableOpacity
                style={[
                  globalStyles.padding7,
                  globalStyles.borderRd3,
                  {
                    backgroundColor: colors['lightTheme'].crayolaBlue,
                  },
                ]}
              >
                <Icon
                  name="plus"
                  type="antdesign"
                  color={colors['lightTheme'].white}
                  size={ICON_SIZE_PLUS}
                />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={[
                globalStyles.pH12,
                globalStyles.pV6,
                globalStyles.borderRd4,
                { backgroundColor: colors['lightTheme'].crayolaBlue },
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold14,
                  { color: colors['lightTheme'].textTertiary },
                ]}
              >
                {Strings.ADD_TO_CART}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      }
    />
  );
};
