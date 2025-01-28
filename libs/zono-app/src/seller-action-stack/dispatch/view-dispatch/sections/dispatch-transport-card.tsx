import { View } from 'react-native';
import { Container } from './container';
import { Image } from 'react-native';
import { ImageSourcePropType } from 'react-native';
import { DispatchListDetailsRes } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Text } from '../../../../common';
import { colors, globalStyles } from '../../../../styles';
import { PNGS, SVGS } from '../../../../assets';

interface Props {
  data?: DispatchListDetailsRes;
}
export const DispatchTransportCard: React.FC<Props> = ({ data }) => {
  const phoneAndVehicleInfo = React.useMemo(() => {
    let temp = '';
    if (data?.driverPhone) {
      temp += `+91 ${data.driverPhone}`;
    }
    if (data?.vehicleNumber) {
      temp += `${temp.length ? ' • ' : ''}${data?.vehicleNumber}`;
    }

    return temp;
  }, [data]);
  return (
    <View style={globalStyles.gap12}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        TRANSPORTER & VEHICLE DETAILS
      </Text>
      <Container style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexRow, globalStyles.gap12]}>
          <Image source={PNGS.VehicleHandle as ImageSourcePropType} />
          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].black,
                },
              ]}
            >
              {data?.driverName || 'N/A'}
            </Text>

            {!!phoneAndVehicleInfo && (
              <Text
                selectable
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {phoneAndVehicleInfo}
              </Text>
            )}
            {!!data?.transporterName && (
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {data?.transporterName}
              </Text>
            )}
          </View>
        </View>
        <SVGS.PhoneBlueCircle />
      </Container>
    </View>
  );
};
