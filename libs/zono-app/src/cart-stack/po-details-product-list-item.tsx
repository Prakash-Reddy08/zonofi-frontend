import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { getFormattedAmount } from '@zonofi/common';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';
import { PromotionItem, PromotionTag } from '.';
import { DetailsItem } from '../common';
import { CartActionButton } from './cart-action-button';
import { Divider } from 'react-native-paper';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

interface PoDetailsProductListItemProps {
  code: string | number;
  promotionId?: number;
  name: string;
  promotionPrice?: number;
  pts: number;
  gstPercent: string;
  gstPrice: number;
  orderedAmt?: number;
  freshDeskTicketId?: number;
  lineStatus?: string;
  selectedOrder?: any;
  isLastItem?: boolean;
}

export const PoDetailsProductListItem: React.FC<
  PoDetailsProductListItemProps
> = ({
  code,
  name,
  promotionPrice,
  pts,
  gstPercent,
  gstPrice,
  promotionId,
  orderedAmt,
  freshDeskTicketId,
  lineStatus,
  selectedOrder,
  isLastItem = false,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

  useEffect(() => {
    if (promotionId && !_.isNil(promotionId)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: promotionId,
      });
    }
  }, [promotionId, sellerWorkspaceId]);

  return (
    <View style={[globalStyles.flex1]}>
      <View
        style={[
          globalStyles.pV16,
          globalStyles.flexRowAlFlexStartJcSpaceBetn,
          globalStyles.flex1,
        ]}
      >
        <View style={[globalStyles.flex1]}>
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {`${Strings.SKU_X.replace('X', code?.toString())}`}
            </Text>
            {schemeResponse?.data && (
              <View style={[globalStyles.mH4]}>
                <PromotionTag
                  promotionType={schemeResponse?.data?.promotionType}
                  baseQty={Number(schemeResponse?.data?.minimumQty)}
                  freeQty={Number(schemeResponse?.data?.qtyY)}
                  discount={Number(schemeResponse?.data?.discountPercentage)}
                />
              </View>
            )}
          </View>
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              globalStyles.mT2,
              { color: colors['lightTheme'].textSix },
            ]}
          >
            {_.startCase(_.camelCase(name))}
          </Text>
          <View
            style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mT4]}
          >
            <View style={[globalStyles.flexColumn]}>
              {!_.isNil(promotionId) && promotionId !== 0 && (
                <View style={[globalStyles.flexRow]}>
                  <Icon name="dot-single" type="entypo" color="black" />
                  <PromotionItem
                    scheme={schemeResponse?.data}
                    savings={promotionPrice}
                  />
                </View>
              )}
              <View style={[globalStyles.mT2]}>
                <DetailsItem
                  bulletedItem={true}
                  header={`${
                    UltimateConfig.APP === AppName.PHARMCONNECT
                      ? Strings.PTS
                      : Strings.PRICE
                  }: `}
                  headerColor={colors['lightTheme'].textSecondary}
                  value={`${getFormattedAmount(pts)}`}
                  valueStyle={globalStyles.poppinMedium10}
                  valueColor={colors['lightTheme'].textPrimary}
                />
              </View>
              <View style={[globalStyles.mT2]}>
                <DetailsItem
                  bulletedItem={true}
                  header={Strings.GST_X_INC.replace(
                    'X% ',
                    gstPercent.toString()
                  )}
                  headerColor={colors['lightTheme'].textSecondary}
                  value={Strings.RUPEE_X.replace(
                    'X',
                    gstPrice.toLocaleString()
                  )}
                  valueStyle={globalStyles.poppinMedium10}
                  valueColor={colors['lightTheme'].textPrimary}
                />
              </View>
              <View style={[globalStyles.mT2]}>
                <DetailsItem
                  bulletedItem={true}
                  header={Strings.TOTAL_AMNT}
                  headerColor={colors['lightTheme'].textSecondary}
                  value={`${getFormattedAmount(orderedAmt)}`}
                  valueStyle={globalStyles.poppinMedium10}
                  valueColor={colors['lightTheme'].textPrimary}
                />
              </View>
            </View>
          </View>
        </View>
        <View style={[globalStyles.pT20, globalStyles.flex1]}>
          <CartActionButton
            status={lineStatus}
            selectedOrder={selectedOrder}
            freshDeskTicketId={freshDeskTicketId}
          />
        </View>
      </View>
      {!isLastItem && <Divider style={[globalStyles.divider]} />}
    </View>
  );
};
