import React, { useContext } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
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
} from '@zonofi/shared';
import {
  useAppSelector,
  ProductVariants,
  getActivePOOrderLines,
  POLineData,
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
    return data.map((product) => {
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

      return {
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
        productTitle:
          product?.name && !_.isEmpty(product?.name) ? (
            <div
              style={{
                justifyContent: 'space-between',
              }}
            >
              {product?.name?.length < 30 ? (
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
                  {product?.name}
                </p>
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
              )}

              <div
                style={{
                  flexDirection: 'row',
                  display: 'flex',
                }}
              >
                {allOffers.slice(0, 2).map((item) => {
                  if (_.isString(item)) {
                    return item === 'isSpecial'
                      ? getTag('Special Product', SVGS.Special)
                      : getTag(item, item === 'New' ? SVGS.New : SVGS.Folder);
                  } else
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
                          if (_.isString(item)) {
                            getTag(
                              item,
                              item === 'New' ? SVGS.New : SVGS.Folder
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
                          return null;
                        })}
                      </div>
                    }
                  />
                ) : null}
              </div>
            </div>
          ) : (
            '-'
          ),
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
        pts: getFormattedAmount((product.price ?? 0) / 100),
        ptr: product.PTR ?? '-',
        currentStock: product.stock ?? '-',
        cfaInventory: '-',
        margin: product.margin ?? '-',
        packSize: product.packSize ?? '1',
        taxCategory: product.taxCategory.name,
        addToCart: product,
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
      />
    </View>
  );
};

export default ProductsList;
