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
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT10]}
      >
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

          <Tag
            backgroundColor={getOrderStyle(status).backgroundColor}
            textColor={getOrderStyle(status).text}
            text={getOrderStatus(status)}
            font={globalStyles.sfProMedium14}
            containerStyle={[globalStyles.borderRd3]}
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
              {
                color:
                  UltimateConfig.APP === AppName.PHARMCONNECT
                    ? colors['lightTheme'].brandiesBlue
                    : colors['lightTheme'].primary,
              },
              globalStyles.mT2,
            ]}
          >
            {more ? 'More' : 'Less'}
          </Text>
          <Icon
            name={more ? 'down' : 'up'}
            type="antdesign"
            color={
              UltimateConfig.APP === AppName.PHARMCONNECT
                ? colors['lightTheme'].brandiesBlue
                : colors['lightTheme'].primary
            }
            size={12}
            style={{ ...globalStyles.pL4, ...globalStyles.mT2 }}
          />
        </AccordionTouchable>
      </View>
    </>
  );
};
