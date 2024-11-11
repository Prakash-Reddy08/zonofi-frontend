import { View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { colors, globalStyles } from '../styles';
import { getCalculatedAmount } from '@zonofi/common';
import _, { isEmpty } from 'lodash';
import { Strings } from '../constants';
import { ImportSourceEnum, InviteUserType } from '../types';
import { Text } from '../common';

interface POProductInfoProps {
  name: string;
  uploadedProductName?: string;
  lineDiscount: any;
  discountAmount?: string;
  isPercentDiscount?: boolean;
  showAddDiscount: boolean;
  onRemove?: () => void;
  selectedOrder?: any;
  showLoader?: boolean;
  isMapped: boolean;
  loggedInUserType?: string;
}

export const POProductInfo: React.FC<POProductInfoProps> = ({
  name,
  uploadedProductName,
  lineDiscount,
  discountAmount,
  isPercentDiscount,
  showAddDiscount,
  onRemove,
  selectedOrder,
  showLoader,
  isMapped,
  loggedInUserType,
}) => {
  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          {
            color: isMapped
              ? colors['lightTheme'].red
              : colors['lightTheme'].secondaryBlack,
          },
        ]}
      >
        {isMapped ? 'Unmapped' : _.startCase(_.camelCase(name))}
      </Text>
      {uploadedProductName && (
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mT2,
            {
              color: colors['lightTheme'].textSecondary,
            },
          ]}
        >
          {`Parsed: ${_.startCase(_.camelCase(uploadedProductName))}`}
        </Text>
      )}
      {!isEmpty(lineDiscount) && (
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: colors['lightTheme'].checkGreen,
              },
            ]}
          >
            {`${!isPercentDiscount ? '₹' : ''}${
              Number(lineDiscount?.discount) / (!isPercentDiscount ? 100 : 1)
            }${isPercentDiscount ? '%' : ''} ${Strings.OFFER_APPLY}`}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: colors['lightTheme'].textSecondary,
              },
            ]}
          >
            {` ${Strings.WORTH} `}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: colors['lightTheme'].checkGreen,
              },
            ]}
          >
            {getCalculatedAmount(discountAmount)}
          </Text>

          {loggedInUserType?.toLowerCase() !== InviteUserType.DISTRIBUTOR &&
            selectedOrder?.modeOfOrder !== ImportSourceEnum.MANUAL &&
            !showAddDiscount &&
            (showLoader ? (
              <ActivityIndicator
                color={colors['lightTheme'].red70Opacity}
                size={'small'}
                style={[globalStyles.mL10]}
              />
            ) : (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={onRemove}
                style={[
                  globalStyles.pH4,
                  globalStyles.pV0,
                  globalStyles.borderWidth1,
                  globalStyles.borderRd3,
                  globalStyles.mL8,
                  {
                    borderColor: colors['lightTheme'].textSecondaryGRey,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].red70Opacity,
                    },
                  ]}
                >
                  {Strings.REMOVE}
                </Text>
              </TouchableOpacity>
            ))}
        </View>
      )}
    </View>
  );
};
