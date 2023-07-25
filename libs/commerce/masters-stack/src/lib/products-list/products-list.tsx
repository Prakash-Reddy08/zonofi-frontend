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
  useKeyPress,
} from '@zonofi/shared';
import {
  useAppSelector,
  ProductVariants,
  getActivePOOrderLines,
  POLineData,
  getSearchActive,
  dispatch,
  updateSearchActive,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import { OfferTooltip } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';

export interface ProductsListProps {
  data: ProductVariants[];
  onOpenDrawer: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  selectedRows: any[];
  setSelectedRows: (row: any) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const ProductsList: React.FC<ProductsListProps> = ({
  data,
  onOpenDrawer,
  selectedIds,
  setSelectedIds,
  setSortBy,
  sortDirection,
  setSortDirection,
  selectedRows,
  setSelectedRows,
  columnConfig,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [keyboardItemMetaData, setSearchItemMetaData] = useState<
    KeyboardItemMetaData[]
  >([]);
  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);
  const [currentActiveIndex, setCurrentActiveIndex] = useState(0);
  const isSearchActive = useAppSelector(getSearchActive);

  useKeyPress(
    ['Enter', 'Backspace', 'Tab', 's'],
    (event: KeyboardEvent) => {
      // Product list handler
      const container = containerRef.current;

      if (container) {
        let newCurrentIndex = currentActiveIndex;
        if (event.shiftKey && event.code === 'Tab') {
          if (currentActiveIndex !== 0) {
            newCurrentIndex = Math.max(currentActiveIndex - 1, 0);
            const tempArr = keyboardItemMetaData?.slice();
            if (tempArr) {
              tempArr[newCurrentIndex].keyboardEditQty = true;
            }
            setSearchItemMetaData(tempArr);
            scrollToItem(newCurrentIndex);
          }
        } else if (event.key === 'Tab') {
          newCurrentIndex = Math.min(
            currentActiveIndex + 1,
            (data?.length ?? 0) - 1
          );
          const tempArr = keyboardItemMetaData?.slice();
          if (tempArr) {
            tempArr[newCurrentIndex].keyboardEditQty = true;
          }
          setSearchItemMetaData(tempArr);
          scrollToItem(newCurrentIndex);
        } else if (event.code === 'Enter') {
          const tempArr = keyboardItemMetaData?.slice();
          if (tempArr) {
            tempArr[currentActiveIndex].keyboardAddToCart = true;
          }
          setSearchItemMetaData(tempArr);
        } else if (event.altKey && event.key === 's') {
          dispatch(updateSearchActive(true));
        }
        setCurrentActiveIndex(newCurrentIndex);
      }
    },
    isSearchActive
  );

  const scrollToItem = (index: number) => {
    const listItemRef = listItemRefs.current[index];
    if (listItemRef) {
      if (containerRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const itemRect = listItemRef.getBoundingClientRect();

        const itemTop = itemRect.top - containerRect.top - 100;
        const itemBottom = itemRect.bottom - containerRect.top + 50;
        const containerHeight = containerRef.current.clientHeight;

        if (itemTop < 0) {
          containerRef.current.scrollTop += itemTop;
        } else if (itemBottom > containerHeight) {
          containerRef.current.scrollTop += itemBottom - containerHeight;
        }
      }
    }
  };

  const keyboardCallback = (selectedIndex: number, keyCombination?: string) => {
    setSearchItemMetaData((prevState) => {
      const tempArr = prevState;
      let newCurrentIndex = selectedIndex;
      if (keyCombination === 'tab') {
        newCurrentIndex = Math.min(selectedIndex + 1, (data?.length ?? 0) - 1);
        tempArr[selectedIndex].keyboardEditQty = false;
        tempArr[newCurrentIndex].keyboardEditQty = true;
      } else if (keyCombination === 'shiftTab') {
        newCurrentIndex = Math.max(selectedIndex - 1, 0);
        tempArr[selectedIndex].keyboardEditQty = false;
        tempArr[newCurrentIndex].keyboardEditQty = true;
      } else if (keyCombination === 'delete') {
        tempArr[newCurrentIndex].keyboardAddToCart = false;
      } else if (keyCombination === 'escape' || keyCombination === 'blur') {
        tempArr[newCurrentIndex].keyboardEditQty = false;
      } else if (keyCombination === 'click') {
        tempArr[newCurrentIndex].keyboardEditQty = true;
      }
      scrollToItem(newCurrentIndex);
      setCurrentActiveIndex(newCurrentIndex);
      return tempArr;
    });
  };

  useEffect(() => {
    const tempArr: KeyboardItemMetaData[] = [];
    if (data?.length) {
      data?.forEach((item, index) => {
        tempArr.push({
          keyboardAddToCart: false,
          keyboardIsActive: false,
          keyboardEditQty: false,
          keyboardCallback: keyboardCallback,
          keyboardListIndex: index,
        });
      });
    }
    if (tempArr && tempArr[0]) {
      tempArr[0].keyboardEditQty = true;
    }
    setSearchItemMetaData(tempArr);
  }, [data, data[0]?.name]);

  const getTag = (text: string, image: string) => {
    return (
      <Tag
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

  const getRowCellDataMap = (data: ProductVariants[]) => {
    return data.map((product, index) => {
      const productInACart =
        orderLines.find(
          (x: POLineData) => Number(x?.productVariantId) === product?.id
        )?.quantity || 0;

      const promotion = product.promotions && product.promotions[0];

      let allOffers = [
        ...(product?.promotions ?? []),
        ...(product?.collections ?? []),
      ];

      if (product.isSpecial) {
        allOffers = ['isSpecial', ...allOffers];
      }

      const additionalOffers = allOffers.slice(2);

      const isSelected = currentActiveIndex === index;
      if (keyboardItemMetaData[index]) {
        if (isSelected) {
          keyboardItemMetaData[index].keyboardIsActive = true;
        } else {
          keyboardItemMetaData[index].keyboardIsActive = false;
        }
      }
      //@ts-ignore
      const disc = Number(product?.promotions[0]?.discount);
      //@ts-ignore
      const discType = product?.promotions[0]?.promotionType;
      return {
        id: product.id,
        skuCode: product.sku,
        skuCodeSelection: {
          title: product.sku,
          image: (
            <TouchableOpacity
              onPress={() => {
                if (productInACart === 0) {
                  if (selectedIds?.includes(product?.id)) {
                    setSelectedIds(
                      selectedIds.filter((x) => x !== product?.id)
                    );
                    setSelectedRows(
                      selectedIds.filter((x) => x !== product?.id)
                    );
                  } else {
                    setSelectedIds([...selectedIds, product?.id]);
                    setSelectedRows([...selectedRows, product]);
                  }
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri:
                    productInACart === 0
                      ? selectedIds?.includes(product?.id)
                        ? SVGS.Checked
                        : SVGS.DefaultCheck
                      : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </TouchableOpacity>
          ),
          isHyperLink: true,
          navigate: () => {
            onOpenDrawer(Number(product?.id));
          },
        },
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
              {allOffers.slice(0, 2).map((item) => {
                console.log("item",item)
                if (_.isString(item)) {
                  return item === 'isSpecial'
                    ? getTag('Special Product', SVGS.Special)
                    : item.toLowerCase() === 'new'
                    ? getTag(
                        item,
                        item.toLowerCase() === 'new' ? SVGS.New : SVGS.Folder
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
                        fontSize: 16,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        padding: 0,
                        margin: 0,
                        marginBottom: 3,
                      }}
                    >
                      {`+ ${additionalOffers.length}`}
                    </p>
                  }
                  event="click"
                  content={
                    <div
                      style={{
                        flexDirection: 'row',
                        display: 'flex',
                      }}
                    >
                      {additionalOffers.map((item) => {
                        console.log("items...",item)
                        if (_.isString(item)) {
                          getTag(item, item === 'New' ? SVGS.New : SVGS.Folder);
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
                        return null;
                      })}
                    </div>
                  }
                />
              ) : null}
            </div>
          ) : null,
        ],
        status: (
          <Tag
            style={{
              backgroundColor: product.enabled
                ? theme.status.background.success
                : theme.status.background.danger,
              text: product.enabled
                ? theme.status.success
                : theme.status.danger,
              borderColor: colors.transparent.color,
              borderRadius: 4,
            }}
            label={product.enabled ? 'ACTIVE' : 'INACTIVE'}
            borderless={true}
            letterSpacing={true}
          />
        ),
        scheme: promotion?.promotion ?? '-',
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
        ptr: getFormattedAmount((product.PTR ?? 0) / 100),
        currentStock: product.stock ?? '-',
        cfaInventory: '-',
        margin: product?.margin ? (
          <View>
            <Text style={styles.marginWrapper}>
              {product?.PTR &&
                getFormattedAmount((product?.PTR - product?.price) / 100)}
            </Text>
            {!_.isNaN(disc) && (
              <Text
                style={[
                  styles.notStrikedText,
                  {
                    // color: 'rgba(128,128,128,0.7)'
                    color: theme.details.subheader,
                  },
                ]}
              >
                {Math.ceil(
                  parseFloat(
                    product?.margin?.slice(0, product?.margin?.length - 1)
                  ) * 100
                ) /
                  100 +
                  '%'}
              </Text>
            )}
          </View>
        ) : (
          '-'
        ),
        // product?.margin ?
        //   Math.ceil(
        //     parseFloat(product?.margin?.slice(0, product?.margin?.length - 1)) *
        //     100
        //   ) / 100 + '%' : '-',
        packSize: product.packSize ?? '1',
        taxCategory: product.taxCategory.name,
        addToCart: isSearchActive
          ? product
          : {
              product: product,
              keyboardItemMetaData: keyboardItemMetaData[index],
            },
      };
    });
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === data?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      const temp = data
        ?.filter((x: any) => x?.productInCart === 0 && x?.id)
        ?.map((x: any) => x?.id);
      const tempRow = data?.filter((x: any) => x?.productInCart === 0 && x?.id);
      if (selectedIds?.length !== 0) {
        setSelectedIds([]);
        setSelectedRows([]);
      } else {
        setSelectedIds(temp);
        setSelectedRows(tempRow);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    onOpenDrawer,
    checkboxData
  );

  return (
    <View
      style={{
        height: '100%',
      }}
    >
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
        containerRef={containerRef}
        currentActiveIndex={currentActiveIndex}
        listItemRefs={listItemRefs}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  ptsWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    padding:0
  },
  strikedText: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  notStrikedText: {
    fontSize: 12,
    // textDecorationLine: 'line-through',
    marginLeft: 3,
    opacity: 0.7,
  },
  marginWrapper: {
    color: '#24118A',
  },
});
export default ProductsList;
