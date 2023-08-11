import { Text, View } from 'react-native';
import { AccordionT, AccordionTouchable } from '../common';
import { OrderLedgerDetails } from './order-ledger-details';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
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
import { InvoiceLedgerDetails } from './invoice-ledger-details';

interface InvoiceLedgerAccordionProps {}
export const InvoiceLedgerAccordion: React.FC<
  InvoiceLedgerAccordionProps
> = () => {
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

  return (
    <>
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <InvoiceLedgerDetails />
      </AccordionT>
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT10]}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          <View
            style={[
              globalStyles.p4,
              globalStyles.borderRd8,
              { backgroundColor: colors['lightTheme'].azureishWhite },
            ]}
          >
            <Text
              style={[
                globalStyles.poppinMedium14,

                {
                  color: colors['lightTheme'].crayolaBlue,
                },
              ]}
            >
              {Strings.MAN_ORR}
            </Text>
          </View>
          <View
            style={[
              globalStyles.p4,
              globalStyles.borderRd8,
              globalStyles.mL4,
              { backgroundColor: colors['lightTheme'].paleLavender },
            ]}
          >
            <Text
              style={[
                globalStyles.poppinMedium14,

                {
                  color: colors['lightTheme'].persianIndigo,
                },
              ]}
            >
              {Strings.STATUS_INV}
            </Text>
          </View>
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
              { color: colors['lightTheme'].crayolaBlue },
            ]}
          >
            {more ? 'More' : 'Less'}
          </Text>
          <Animated.View style={[animatedStyle.icon]}>
            <Icon
              name="down"
              type="antdesign"
              color={colors['lightTheme'].crayolaBlue}
              size={12}
            />
          </Animated.View>
        </AccordionTouchable>
      </View>
    </>
  );
};
