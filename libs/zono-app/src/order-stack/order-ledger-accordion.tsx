import { Text, View } from 'react-native';
import { AccordionT, AccordionTouchable, Tag } from '../common';
import { OrderLedgerDetails } from './order-ledger-details';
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
import {
  FileTypeEnum,
  getImportSource,
  getOrderStatus,
  getOrderStyle,
} from '../helpers';

interface OrderLedgerAccordionProps {
  legderData: {
    totalOrderValue: number;
    schemeSavings: number;
    grossOrderValue: number;
    netOrderValue: number;
    tax: number;
  };
  source?: string;
  status?: string;
}

export const OrderLedgerAccordion: React.FC<OrderLedgerAccordionProps> = ({
  legderData,
  source,
  status,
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
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <OrderLedgerDetails legderData={legderData} />
      </AccordionT>
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT10]}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          <Tag
            backgroundColor={importSource.backgroundColor}
            textColor={importSource.color}
            text={importSource.text}
            font={globalStyles.sfProMedium14}
            containerStyle={[globalStyles.pV2, globalStyles.borderRd3]}
            />
          <View style={[globalStyles.mL4]} />
          <Tag
            backgroundColor={getOrderStyle(status).backgroundColor}
            textColor={getOrderStyle(status).text}
            text={getOrderStatus(status)}
            font={globalStyles.sfProMedium14}
            containerStyle={[globalStyles.pV2, globalStyles.borderRd3]}
          />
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
              { color: colors['lightTheme'].brandiesBlue },
              globalStyles.mT2
            ]}
          >
            {more ? 'More' : 'Less'}
          </Text>
           <Icon
              name={more ? "down" : "up"}
              type="antdesign"
              color={colors['lightTheme'].brandiesBlue}
              size={12}
              style={{...globalStyles.pL4, ...globalStyles.mT2}}
            />
        </AccordionTouchable>
      </View>
    </>
  );
};
