import React, { useContext, useState } from 'react';
import {
  ColumnKey,
  ColumnConfig,
  Pricing,
  useUpdatePriceListMutation,
  useAppSelector,
  getPrincipalWorkspaceDetails,
  CriteriaEnum,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  PricingStrategy,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import Popup from 'reactjs-popup';
import { TouchableOpacity, View, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import { TexitWithBgColor } from './text-with-bg-color';
import IconWithText from './icon-with-text';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
export interface PriceListStackProps {
  configName?: string;
  priceListData: Pricing[];
  columnConFig: Record<ColumnKey, ColumnConfig>;
}

export function PriceListTable(props: PriceListStackProps) {
  const navigate = useNavigate();
  const { columnConFig, priceListData, configName } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columns = useReactTableCell(columnConFig);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [updatePriceListReq, updatePriceListRes] = useUpdatePriceListMutation();

  const editAction = (priceListId: string) => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-end',
          cursor: 'pointer',
        }}
      >
        <Popup
          trigger={
            <View>
              <Icon
                type={'feather'}
                name={'more-vertical'}
                color={colors.manatee.color}
                size={25}
              />
            </View>
          }
          on={['click']}
          position={['bottom right', 'top right']}
          closeOnDocumentClick
          arrowStyle={{ color: theme.tag }}
        >
          <View
            style={{
              shadowColor: colors.black.color,
              shadowOpacity: 0.29,
              shadowRadius: 12,
              shadowOffset: { height: 4, width: 0 },
              backgroundColor: colors.white.color,
              borderWidth: 1,
              borderColor: '#C9CCD680',
              borderRadius: 4,
              paddingVertical: 6,
              minWidth: 100,
            }}
          >
            <Hoverable>
              {({ hovered }) => (
                <TouchableOpacity
                  style={{
                    backgroundColor: hovered ? '#4481B41F' : 'white',
                    paddingLeft: 8,
                    paddingVertical: 6,
                    paddingRight: 12,
                    display: 'flex',
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                  }}
                  onPress={() =>
                    updatePriceListReq({
                      sellerWorkspaceId: selectedPrincipal.sellerId,
                      priceListId: priceListId,
                      isDeactivate: true,
                    })
                  }
                >
                  <Icon
                    type={'font-awesome'}
                    name={'toggle-off'}
                    size={14}
                    color="#DD360C"
                  />
                  <Text
                    style={[
                      {
                        fontSize: 14,
                        color: '#DD360C',
                        ...theme.fontConfig.regular,
                      },
                    ]}
                  >
                    Deactivate
                  </Text>
                </TouchableOpacity>
              )}
            </Hoverable>
            <Hoverable>
              {({ hovered }) => (
                <TouchableOpacity
                  style={{
                    backgroundColor: hovered ? '#4481B41F' : 'white',
                    paddingLeft: 8,
                    paddingVertical: 6,
                    paddingRight: 12,
                    display: 'flex',
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                  }}
                  onPress={() =>
                    updatePriceListReq({
                      sellerWorkspaceId: selectedPrincipal.sellerId,
                      priceListId: priceListId,
                      isDelete: true,
                    })
                  }
                >
                  <Icon
                    type={'antdesign'}
                    name={'delete'}
                    size={14}
                    color="#DD360C"
                  />
                  <Text
                    style={[
                      {
                        fontSize: 14,
                        color: `#DD360C`,
                        ...theme.fontConfig.regular,
                      },
                    ]}
                  >
                    Delete
                  </Text>
                </TouchableOpacity>
              )}
            </Hoverable>
          </View>
        </Popup>
      </div>
    );
  };

  const getColor = (status: string) => {
    if (status === 'EXPIRED') {
      return {
        bgColor: '#C935321A',
        fontColor: '#C93532',
      };
    } else if (status === 'SCHEDULED') {
      return {
        bgColor: '#DBE9FF',
        fontColor: '#0067FF',
      };
    } else if (status === 'DRAFT') {
      return {
        bgColor: '#F1F2F4',
        fontColor: '#626F86',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };
  const getRowData = () => {
    return priceListData?.map((item) => {
      return {
        name: {
          title: item.name,
          isHyperLink: true,
          navigate: () =>
            navigate(CFA_COMMERCE_APP_ROUTES.EDIT_PRICE_LIST, {
              state: {
                id: item.priceListId,
              },
            }),
        },
        // filterby: <NameList names={item.filterBy || []} />,
        code: (
          <div
            onClick={() => {
              navigate(CFA_COMMERCE_APP_ROUTES.EDIT_PRICE_LIST, {
                state: {
                  id: item.priceListId,
                },
              });
            }}
          >
            <IconWithText
              title={item.code}
              iconProps={ item.status !== 'Draft' ? {
                text:
                  item.criteria === configName ? 'Applied' : 'Not Apllied',
                textColor:
                  item.criteria === configName ? '#249F6C' : '#8C5E00',
                size: 14,
                iconName:
                  item.criteria === configName ? 'checkcircle' : 'warning',
                iconType: 'antdesign',
                iconColor:
                  item.criteria === configName ? '#249F6C' : '#DA9100',
              }: {}}
            />
          </div>
        ),
        type: item.type,
        status: (
          <TexitWithBgColor
            text={item.status.toUpperCase()}
            bgColor={getColor(item.status.toLocaleUpperCase()).bgColor}
            fontColor={getColor(item.status.toLocaleUpperCase()).fontColor}
          />
        ),
        numProducts: item.noOfProducts,
        createdOn: moment(item.createdOn).format('DD/MM/YYYY').toString(),
        criteria: item.criteria,
        options: editAction(item.priceListId.toString()),
        cfa: `${item?.cfas[0]?.cfaName || '-'} ${
          item?.cfas?.length > 1 ? `+${item?.cfas?.length - 1}` : ''
        }`,
        customer: `${item?.customers[0]?.customerName || '-'} ${
          item?.customers?.length > 1 ? `+${item?.customers?.length - 1}` : ''
        } `,
      };
    });
  };

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowData() || []}
      wrapperClassName={'fixActionColumn'}
    />
  );
}

export default PriceListTable;
