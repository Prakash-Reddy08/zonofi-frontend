import React, { Dispatch, SetStateAction, useContext, useEffect } from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  colors,
  ThemeContext,
  titleTruncate,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  CustomPopUp,
  getFormattedAmount,
  SchemeTypes,
  Tag,
  CheckboxNavigate,
} from '@zonofi/shared';
import { Product } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import { OfferTooltip } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';

export interface SeletedData {
  id: string;
  productName: string;
  productcode: string;
  productVariantId: number;
}
export interface ProductEditMappingListProps {
  data: Product[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  selectedId: SeletedData[];
  setSelectedId: Dispatch<SetStateAction<SeletedData[]>>;
  onOpenDrawer: (id: number) => void;
}

export const ProductEditMappingList: React.FC<ProductEditMappingListProps> = ({
  data,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  selectedId,
  setSelectedId,
  onOpenDrawer,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getTag = (text: string, image: string, index: number) => {
    return (
      <Tag
        key={index}
        variant="small"
        style={{
          text: theme.text.primary,
          borderColor: theme.disabledButton.background,
          backgroundColor: theme.primary,
          borderRadius: 4,
        }}
        label={text}
        iconLeft={
          <Image
            source={{ uri: image }}
            style={{
              alignSelf: 'center',
              height: 10,
              width: 10,
              padding: 3,
            }}
          />
        }
      />
    );
  };

  useEffect(() => {
    if (data?.length === 1) {
      const product__ = data[0]?.productVariants[0];
      setSelectedId([
        {
          id: `${product__?.id}`,
          productName: product__?.name,
          productcode: product__?.sku,
          productVariantId: product__?.productVariantId,
        },
      ]);
    } else {
      setSelectedId([
        {
          id: '',
          productName: '',
          productcode: '',
          productVariantId: 0,
        },
      ]);
    }
  }, []);

  const getRowCellDataMap = (data: Product[]) => {
    return data.map((product, index) => {
      const product_ = product?.productVariants[0];

      const allOffers = [
        ...(product_?.promotions ?? []),
        ...(product_?.collections ?? []),
      ];

      const additionalOffers = allOffers.slice(2);

      //@ts-ignore
      const disc = Number(product_?.discount);
      //@ts-ignore
      const discType = product_?.promotionType;
      return {
        skuCode: (
          <CheckboxNavigate
            title={product_.sku}
            image={
              <TouchableOpacity
                onPress={() => {
                  setSelectedId([
                    {
                      id: `${product_?.id}`,
                      productName: product_?.name,
                      productcode: product_?.sku,
                      productVariantId: product_?.productVariantId,
                    },
                  ]);
                }}
                style={{
                  paddingRight: 20,
                  paddingLeft: 5,
                }}
              >
                <Image
                  source={{
                    uri: selectedId.some((obj) => obj.id === `${product_?.id}`)
                      ? SVGS.Checked
                      : SVGS.DefaultCheck,
                  }}
                  style={{
                    height: 15,
                    width: 15,
                  }}
                />
              </TouchableOpacity>
            }
            isHyperLink={true}
            navigate={() => {
              onOpenDrawer(Number(product_?.id));
            }}
          />
        ),
        productTitle: [
          product ? (
            _.name && !_.isEmpty(product_?.name) ? (
              product_?.name?.length < 30 ? (
                product_?.name
              ) : (
                <CustomPopUp
                  icon={
                    <p
                      style={{
                        fontSize: 16,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        padding: 0,
                        margin: 0,
                        marginBottom: 3,
                      }}
                    >
                      {titleTruncate(product_.name ?? '-', 20)}
                    </p>
                  }
                  arrow={true}
                  color={'#9399B0'}
                  event={'hover'}
                  content={
                    <span
                      style={{
                        color: colors.white.color,
                        fontSize: 16,
                        ...theme.fontConfig.regular,
                      }}
                    >
                      {product_.name}
                    </span>
                  }
                  padding={'10px'}
                  border={{
                    borderRadius: 3,
                  }}
                />
              )
            ) : (
              '-'
            )
          ) : (
            '-'
          ),
          !_.isEmpty(allOffers) ? (
            <div
              style={{
                flexDirection: 'row',
                display: 'flex',
                marginLeft: -4,
              }}
            >
              {allOffers.slice(0, 2).map((item, index) => {
                if (_.isString(item)) {
                  return item === 'isSpecial'
                    ? getTag('Special Product', SVGS.Special, index)
                    : item.toLowerCase() === 'new'
                    ? getTag(
                        item,
                        item.toLowerCase() === 'new' ? SVGS.New : SVGS.Folder,
                        index
                      )
                    : null;
                } else
                  return (
                    <OfferTooltip
                      variant={
                        item.promotionType === SchemeTypes.BUYXGETY
                          ? 'Free Product'
                          : 'Discount'
                      }
                      text={
                        item.promotionType === SchemeTypes.BUYXGETY
                          ? `Buy ${item.minQtyASC} Qty, get ${item.freeQtyASC} free`
                          : `Buy ${item.minQtyASC} Qty, get ${item.discount} % off`
                      }
                      promotionId={item.id}
                    />
                  );
              })}
              {!_.isEmpty(additionalOffers) ? (
                <CustomPopUp
                  icon={
                    <p
                      style={{
                        fontSize: 14,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        padding: 0,
                        margin: 0,
                        marginBottom: 3,
                        cursor: 'pointer',
                      }}
                    >
                      {`+ ${additionalOffers.length}`}
                    </p>
                  }
                  event="hover"
                  content={
                    <div
                      style={{
                        flexDirection: 'row',
                        display: 'flex',
                      }}
                    >
                      {additionalOffers.map((item, index) => {
                        if (_.isString(item)) {
                          return getTag(
                            item,
                            item === 'New' ? SVGS.New : SVGS.Folder,
                            index
                          );
                        } else {
                          return (
                            <OfferTooltip
                              variant={
                                item.promotionType === SchemeTypes.BUYXGETY
                                  ? 'Free Product'
                                  : 'Discount'
                              }
                              promotionId={item.id}
                            />
                          );
                        }
                      })}
                    </div>
                  }
                />
              ) : null}
            </div>
          ) : null,
        ],
        pts: (
          <View style={styles.ptsWrapper}>
            <Text>{getFormattedAmount((product_.price ?? 0) / 100)}</Text>
            {!_.isNaN(disc) && discType !== 'buy_x_get_y_free' && (
              <Text
                style={[
                  styles.strikedText,
                  {
                    // color: 'rgba(128,128,128,0.7)'
                    color: theme.details.subheader,
                  },
                ]}
              >
                {getFormattedAmount((product_.price ?? 0) / (100 - disc))}
              </Text>
            )}
          </View>
        ),

        packSize: product_.packSize ?? '1',
        customers: 50,
        actions: <View></View>,
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    () => {}
  );

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
      wrapperClassName="fixActionColumn"
    />
  );
};
const styles = StyleSheet.create({
  ptsWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    padding: 0,
  },
  strikedText: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    opacity: 0.7,
    textAlign: 'right',
  },
  notStrikedText: {
    fontSize: 12,
    marginLeft: 3,
    opacity: 0.7,
    textAlign: 'right',
  },
  marginWrapper: {
    color: '#24118A',
  },
});
export default ProductEditMappingList;
