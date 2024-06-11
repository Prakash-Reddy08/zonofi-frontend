import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../../bottom-navigation-stack';
import { PromotionTag } from '../../cart-stack';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { OrderDataLine } from '../../types';
import { camelCase, isEmpty, startCase } from 'lodash';

interface Props {
  data: OrderDataLine;
}

export const ProductEditCard: React.FC<Props> = ({ data }) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

  useEffect(() => {
    if (data.promotionIds && !isEmpty(data.promotionIds)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: Number(data.promotionIds[0]),
      });
    }
  }, [data.promotionIds, sellerWorkspaceId]);

  const backgroundColors = ['#FEE2BE', '#C8FAF9', '#F9D5FE', '#FDF7BC'];

  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.mH12,
        globalStyles.pV12,
        globalStyles.pH12,
        globalStyles.mV6,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.pH12]}>
        <ThreeVerticalSectionsCard
          border={true}
          isShowDefaultContainerStyle={false}
          firstSection={
            <View style={[globalStyles.flexColumn]}>
              <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
                <Text
                  style={[
                    globalStyles.textSecondaryGreyHmedium14,
                    { fontSize: 12 },
                  ]}
                >
                  {Strings.SKU_X.replace('X', '')}
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: colors['lightTheme'].textPrimaryGrey },
                    ]}
                  >
                    {data.skuCode}
                  </Text>
                </Text>
                {data.uploadedProductName && (
                  <View
                    style={[
                      globalStyles.pH4,
                      globalStyles.pV1,
                      globalStyles.borderRd4,
                      globalStyles.mL4,
                      {
                        backgroundColor:
                          backgroundColors[1 % backgroundColors?.length],
                      },
                    ]}
                  >
                    <Text
                      style={[
                        globalStyles.ttHovesMedium10,
                        { color: colors['lightTheme'].textPrimary },
                      ]}
                    >
                      {data.uploadedProductName}
                    </Text>
                  </View>
                )}
                <PromotionTag
                  promotionType={schemeResponse?.data?.promotionType}
                  baseQty={Number(schemeResponse?.data?.minimumQty)}
                  freeQty={Number(schemeResponse?.data?.qtyY)}
                  discount={Number(schemeResponse?.data?.discountPercentage)}
                  containerStyle={[globalStyles.mL4]}
                />
              </View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {startCase(camelCase(data.uploadedProductName))}
              </Text>
            </View>
          }
          secondSection={
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mT4,
              ]}
            >
              <HeaderWithSub
                header={Strings.TOTAL_AMNT.slice(0, -1)}
                sub={data.total.toString()}
              />
              <HeaderWithSub
                header={Strings.PTS}
                sub={data.price?.toString()}
              />
              <HeaderWithSub
                header={Strings.QTY}
                sub={data.newQty?.toString()}
              />
            </View>
          }
          thirdSection={
            <View style={globalStyles.alignSelfFlexEnd}>
              <TouchableOpacity>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    globalStyles.lineHeight24,
                    globalStyles.textUnderline,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  {Strings.ADD_DISCOUNT}
                </Text>
              </TouchableOpacity>
            </View>
          }
        />
      </View>
    </View>
  );
};
