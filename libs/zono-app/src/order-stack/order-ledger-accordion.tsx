import { Text, View } from 'react-native';
import { AccordionT, AccordionTouchable, Tag } from '../common';
import { OrderLedgerDetails } from './order-ledger-details';
import { colors, globalStyles } from '../styles';
import { useAnimatedRef, useSharedValue } from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import React from 'react';
import {
  FileTypeEnum,
  getImportSource,
  getOrderStatus,
  getOrderStyle,
} from '../helpers';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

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
  const height = useSharedValue(0);

  const importSource = getImportSource(source, FileTypeEnum.ORDER);

  return (
    <>
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <OrderLedgerDetails legderData={legderData} />
      </AccordionT>
      <View style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.mT10]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          {UltimateConfig.APP === AppName.PHARMCONNECT && (
            <Tag
              backgroundColor={importSource.backgroundColor}
              textColor={importSource.color}
              text={importSource.text}
              font={globalStyles.sfProMedium14}
              containerStyle={[globalStyles.borderRd3]}
            />
          )}
          <View style={[globalStyles.mL4]} />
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
              globalStyles.ttHovesDemiBold14,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {more ? 'View More' : 'View Less'}
          </Text>
          <Icon
            name={more ? 'down' : 'up'}
            type="antdesign"
            color={colors['lightTheme'].brandiesBlue}
            size={18}
            style={{ ...globalStyles.pL4, ...globalStyles.mT3 }}
          />
        </AccordionTouchable>
      </View>
    </>
  );
};
