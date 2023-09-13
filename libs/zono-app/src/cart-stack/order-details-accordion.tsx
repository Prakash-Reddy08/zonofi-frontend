import { Text, TouchableOpacity, View } from 'react-native';
import { AccordionT, AccordionTouchable } from '../common';
import { colors, globalStyles } from '../styles';
import Animated, {
  Easing,
  useAnimatedRef,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import React from 'react';
import { mix } from '@shopify/react-native-skia';
import { FileTypeEnum, getFormattedAmount, getImportSource } from '../helpers';
import { LedgerEntry } from '../order-stack';
import { Divider } from 'react-native-paper';
import { Strings } from '../constants';

interface OrderDetailsAccordionProps {
  legderData: {
    totalOrderValue: number;
    schemeSavings: number;
    grossOrderValue: number;
    netOrderValue: number;
    tax: number;
  };
  source?: string;
  status?: string;
  onPress?: () => void;
}

export const OrderDetailsAccordion: React.FC<OrderDetailsAccordionProps> = ({
  legderData,
  source,
  status,
  onPress,
}) => {
  const animatedRef = useAnimatedRef<View>();
  const open = useSharedValue(false);
  const [more, setMore] = React.useState(true);
  const progress = useDerivedValue(() =>
    open.value
      ? withSpring(1)
      : withTiming(0, { duration: 400, easing: Easing.linear })
  );
  const height = useSharedValue(0);
  const animatedStyle = {
    //@ts-ignore
    icon: useAnimatedStyle(() => {
      return {
        transform: [{ rotateZ: `${mix(progress.value, 0, Math.PI)}rad` }],
      };
    }),
  };

  const importSource = getImportSource(source, FileTypeEnum.ORDER);

  return (
    <>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH16,
          globalStyles.pB12,
        ]}
      >
        <View style={[globalStyles.flexColAlFlexStartJcCenter]}>
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.poppinRegular14,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {`${Strings.NET_ORD_VAL}: `}
            </Text>
            <Text
              style={[
                globalStyles.poppinSemiBold14,
                globalStyles.pL8,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {getFormattedAmount(legderData.netOrderValue)}
            </Text>
          </View>
          <AccordionTouchable
            animatedRef={animatedRef}
            height={height}
            open={open}
            touchableStyle={[globalStyles.flexRowAlCenter]}
            sideEffects={() => {
              setMore(!more);
            }}
          >
            <Text
              style={[
                globalStyles.poppinSemiBold12,
                {
                  color: colors['lightTheme'].brandiesBlue,
                  textDecorationLine: 'underline',
                  textDecorationColor: colors['lightTheme'].brandiesBlue,
                },
              ]}
            >
              {more ? Strings.VIEW_DETS : Strings.HIDE_DETS}
            </Text>
            <Animated.View style={[animatedStyle.icon, globalStyles.mL2]}>
              <Icon
                name="down"
                type="antdesign"
                color={colors['lightTheme'].crayolaBlue}
                size={12}
              />
            </Animated.View>
          </AccordionTouchable>
        </View>
        <TouchableOpacity
          onPress={onPress}
          style={[
            globalStyles.pV12,
            globalStyles.pH30,
            globalStyles.borderRd8,
            { backgroundColor: colors['lightTheme'].crayolaBlue },
          ]}
        >
          <Text
            style={[
              globalStyles.poppinBold16,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {Strings.CHECK_OUT}
          </Text>
        </TouchableOpacity>
      </View>
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <View style={[globalStyles.p12]}>
          <Divider style={[globalStyles.divider, globalStyles.mV12]} />
          <LedgerEntry
            amount={getFormattedAmount(legderData.totalOrderValue)}
            entry={Strings.TOTAL_ORDER_VAL}
            amountStyle={[globalStyles.poppinRegular14]}
            entryFontStyle={[
              globalStyles.poppinRegular14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
          <LedgerEntry
            amount={getFormattedAmount(legderData.schemeSavings)}
            entry={Strings.SCHEME_SAV}
            amountStyle={[globalStyles.poppinRegular14]}
            entryFontStyle={[
              globalStyles.poppinRegular14,
              { color: colors['lightTheme'].textPrimary },
            ]}
            credit
          />
          <LedgerEntry
            amount={getFormattedAmount(legderData.grossOrderValue)}
            entry={Strings.GROSS_ORD_VAL}
            amountStyle={[globalStyles.poppinRegular14]}
            entryFontStyle={[
              globalStyles.poppinRegular14,
              { color: colors['lightTheme'].textPrimary },
            ]}
            equal
          />
          <Divider style={[globalStyles.divider, globalStyles.mV12]} />

          <LedgerEntry
            amount={getFormattedAmount(legderData.tax)}
            entry={Strings.TAX}
            amountStyle={[globalStyles.poppinRegular14]}
            entryFontStyle={[
              globalStyles.poppinRegular14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
        </View>
      </AccordionT>
    </>
  );
};
