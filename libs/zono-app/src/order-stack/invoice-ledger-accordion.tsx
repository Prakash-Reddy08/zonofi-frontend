import { Text, View } from 'react-native';
import { AccordionT, AccordionTouchable, Tag } from '../common';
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
import { InvoiceLedgerDetails } from './invoice-ledger-details';
import { FileTypeEnum, getImportSource } from '../helpers';

interface InvoiceLedgerAccordionProps {
  legderData: {
    totalOrderValue: number;
    schemeSavings: number;
    grossOrderValue: number;
    netOrderValue: number;
    tax: number;
  };
  source?: string;
}

export const InvoiceLedgerAccordion: React.FC<InvoiceLedgerAccordionProps> = ({
  legderData,
  source,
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
        <InvoiceLedgerDetails
          legderData={{
            totalValue: legderData.totalOrderValue,
            schemeSavings: legderData.schemeSavings,
            grossValue: legderData.grossOrderValue,
            netValue: legderData.netOrderValue,
            tax: legderData.tax,
          }}
        />
      </AccordionT>
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT10]}
      >
        <Tag
          backgroundColor={importSource.backgroundColor}
          textColor={importSource.color}
          text={importSource.text}
        />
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
