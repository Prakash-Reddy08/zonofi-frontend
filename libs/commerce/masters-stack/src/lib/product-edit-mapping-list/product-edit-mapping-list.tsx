import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { View, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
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
  KeyboardItemMetaData,
  scrollToItem,
  KeyboardAction,
  CustomerProductColumnKey,
} from '@zonofi/shared';
import {
  useAppSelector,
  ProductVariants,
  getActivePOOrderLines,
  POLineData,
  getSearchActive,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  OfferTooltip,
  ProtectedTouchableOpacity,
} from '@zonofi/seller-design-system';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';

interface ProductEditMapping {
    sku: string;
    name: string;
    promotions: string[];
    collections: string[];
    price: number;
    packSize: number;
    customers: number;
}

// ProductVariants[]

export interface ProductEditMappingListProps {
  data: ProductEditMapping[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
}

export const ProductEditMappingList: React.FC<ProductEditMappingListProps> = ({
  data,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [keyboardItemMetaData, setKeyboardItemMetaData] =
    useState<KeyboardItemMetaData>({
      keyboardAction: KeyboardAction.null,
      keyboardCallback: () => {},
      keyboardActiveIndex: -1,
      itemIndex: -1,
    });
  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);
  const isSearchActive = useAppSelector(getSearchActive);
  const loggedInUserType = useGetLoggedInUserType();
  const isUserPermittedToCreateOrder = useGetIsUserPermitted(['order_write']);

  const handleKeyDown = (event: KeyboardEvent) => {
    // Product list handler
    const container = containerRef.current;

    if (container) {
      let newCurrentIndex = keyboardItemMetaData.keyboardActiveIndex;
      if (event.shiftKey && event.code === 'Tab') {
        event.preventDefault();
        if (keyboardItemMetaData.keyboardActiveIndex !== 0) {
          newCurrentIndex = Math.max(
            keyboardItemMetaData.keyboardActiveIndex - 1,
            -1
          );
          setKeyboardItemMetaData((prevState) => {
            return {
              ...prevState,
              keyboardActiveIndex: newCurrentIndex,
              keyboardAction: KeyboardAction.null,
            };
          });
          scrollToItem(containerRef, listItemRefs, newCurrentIndex);
        }
      } else if (event.key === 'Tab') {
        event.preventDefault();
        newCurrentIndex = Math.min(
          keyboardItemMetaData.keyboardActiveIndex + 1,
          (data?.length ?? 0) - 1
        );
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardActiveIndex: newCurrentIndex,
            keyboardAction: KeyboardAction.null,
          };
        });
        scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      } else if (event.code === 'Enter') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Enter,
          };
        });
      } else if (event.code === 'Delete') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Delete,
          };
        });
      }
    }
  };

  useEffect(() => {
    if (!isSearchActive && loggedInUserType !== 'principal') {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [data, keyboardItemMetaData, isSearchActive]);

  const keyboardCallback = (keyCombination: string, itemIndex: number) => {
    if (keyCombination === 'escape' || keyCombination === 'delete') {
      setKeyboardItemMetaData((prevState) => {
        return {
          ...prevState,
          keyboardAction: KeyboardAction.null,
        };
      });
    }
    scrollToItem(
      containerRef,
      listItemRefs,
      keyboardItemMetaData.keyboardActiveIndex
    );
  };

  useEffect(() => {
    setKeyboardItemMetaData((prevState) => {
      return {
        ...prevState,
        keyboardCallback: keyboardCallback,
        keyboardActiveIndex: 0,
      };
    });
  }, []);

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

  const orderLines = useAppSelector(getActivePOOrderLines);

  const getRowCellDataMap = (data: ProductEditMapping[]) => {
    return data.map((product, index) => {
      const promotion = product.promotions && product.promotions[0];

      const allOffers = [
        ...(product?.promotions ?? []),
        ...(product?.collections ?? []),
      ];

      const additionalOffers = allOffers.slice(2);

      //@ts-ignore
      const disc = Number(product?.promotions[0]?.discount);
      //@ts-ignore
      const discType = product?.promotions[0]?.promotionType;
      return {
        skuCode: product.sku,
        productTitle: [
          product?.name && !_.isEmpty(product?.name) ? (
            product?.name?.length < 30 ? (
              product?.name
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
                    {titleTruncate(product.name ?? '-', 20)}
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
                    {product.name}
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
                    null
                    // <OfferTooltip
                    //   variant={
                    //     item.promotionType === SchemeTypes.BUYXGETY
                    //       ? 'Free Product'
                    //       : 'Discount'
                    //   }
                    //   text={
                    //     item.promotionType === SchemeTypes.BUYXGETY
                    //       ? `Buy ${item.minQtyASC} Qty, get ${item.freeQtyASC} free`
                    //       : `Buy ${item.minQtyASC} Qty, get ${item.discount} % off`
                    //   }
                    //   promotionId={item.id}
                    // />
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
                          return null
                        //   return (
                        //     <OfferTooltip
                        //       variant={
                        //         item.promotionType === SchemeTypes.BUYXGETY
                        //           ? 'Free Product'
                        //           : 'Discount'
                        //       }
                        //       promotionId={item.id}
                        //     />
                        //   );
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
            <Text>{getFormattedAmount((product.price ?? 0) / 100)}</Text>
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
                {getFormattedAmount((product.price ?? 0) / (100 - disc))}
              </Text>
            )}
          </View>
        ),

        packSize: product.packSize ?? '1',
        customers: product.customers,
        actions: <View></View>
      };
    });
  };




  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    () => {},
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
