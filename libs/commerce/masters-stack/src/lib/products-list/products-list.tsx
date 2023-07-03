import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import {
  colors,
  ThemeContext,
  titleTruncate,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetSchemeQuery,
  ProductVariants,
  getActivePOOrderLines,
  POLineData,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { CustomPopUp, SVGS } from '@zonofi/commerce-design-system';
import { AddToCart } from '@zonofi/seller-utilities';

export interface ProductsListProps {
  data: any;
  setIsOpen: (state: boolean) => void;
  setSelectedId: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  selectedRows: any[];
  setSelectedRows: (row: any) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setColumnConfig: (key: ColumnKey, value: boolean) => void;
  addProductsToCart?: boolean;
  setActive?: (state: boolean) => void;
}

interface Row {
  original: ProductVariants;
}

export const ProductsList: React.FC<ProductsListProps> = ({
  data,
  setIsOpen,
  setSelectedId,
  selectedIds,
  setSelectedIds,
  setSortBy,
  sortDirection,
  setSortDirection,
  selectedRows,
  setSelectedRows,
  columnConfig,
  setColumnConfig,
  addProductsToCart,
  setActive,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = selectedPrincipal?.sellerId;
  const salesView = selectedPrincipal?.type === 'S';
  const cfaView = selectedPrincipal.isCfa;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

  console.log('');

  const getTag = (tag: any, icon?: string) => {
    return (
      <div
        style={{
          borderRadius: 4,
          borderColor: '#DFE0E0',
          borderWidth: 1,
          borderStyle: 'solid',
          marginRight: 6,
          flexDirection: 'row',
          display: 'flex',
          maxHeight: 20,
          backgroundColor: theme.primary,
          padding: '0px 4px',
        }}
      >
        {icon && <img src={icon} style={{ padding: 3 }} alt="" />}
        <span
          style={{
            fontSize: 12,
            fontFamily: theme.fontConfig.regular.fontFamily,
            textAlign: 'center',
            alignSelf: 'center',
            padding: 4,
            color: theme.text.primary,
            whiteSpace: 'nowrap',
          }}
        >
          {titleTruncate(tag ?? '-', 18)}
        </span>
      </div>
    );
  };

  const getData = (heading: string, value: any) => {
    return (
      <View
        style={{
          paddingHorizontal: 5,
          paddingVertical: 8,
        }}
      >
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 12,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {heading}
        </Text>
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 14,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {value}
        </Text>
      </View>
    );
  };
  const getContent = (
    type: string,
    heading: string,
    code: any,
    sku: any,
    pts: any,
    discount: any,
    minQty: any,
    maxQty: any
  ) => {
    return (
      <View>
        <Text
          style={{
            paddingVertical: 8,
            paddingHorizontal: 5,
            color: '#808285',
            fontSize: 12,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {`SCHEME - ${type}`.toUpperCase()}
        </Text>
        <Text
          style={{
            paddingVertical: 15,
            paddingHorizontal: 5,
            color: theme.text.primary,
            fontSize: 14,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {heading}
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flexDirection: 'row', paddingRight: 15 }}>
            {getData('Scheme Code', code)}
          </View>
          {getData('SKU Code', sku)}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flexDirection: 'row', paddingRight: 15 }}>
            {getData('PTS', pts)}
          </View>
          {type === 'buy_x_get_y_free'
            ? getData('FreeQty', discount)
            : getData('Discount', discount)}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flexDirection: 'row', paddingRight: 15 }}>
            {getData('min Qty', minQty)}
          </View>
          {getData('max Qty', maxQty)}
        </View>
      </View>
    );
  };

  const tableHeader = (headerConfig: ColumnConfig) => {
    if (headerConfig.isAdditional) {
      return null;
    }
    const headerText = headerConfig.name;
    const paddingLeft =
      headerText === 'Product Title' ? (salesView || cfaView ? 0 : 18) : 0;
    const sortByList = ['Tax Category', 'PTS'];
    const selectAll = headerText === 'SKU Code';
    const numberList = ['PTS', 'Current Stock', 'MOQ', 'Tax Category'];
    const justifyContent = numberList.includes(headerText)
      ? 'center'
      : 'flex-start';
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          paddingLeft: paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img
                src={SVGS.SortIcon}
                style={{ marginLeft: 10 }}
                onClick={() => {
                  if (headerText === 'PTS') {
                    setSortBy('price');
                  } else if (headerText === 'Tax Category') {
                    setSortBy('taxCategory');
                  } else {
                    setSortBy('');
                  }
                  if (sortDirection === 'ASC') {
                    setSortDirection('DESC');
                  } else {
                    setSortDirection('ASC');
                  }
                }}
                alt=""
              />
            </>
          ) : !selectAll ? (
            headerText
          ) : !(salesView || cfaView) ? (
            <>
              <img
                src={
                  selectedIds?.length > 0
                    ? selectedIds?.length === data?.length
                      ? SVGS.Checked
                      : SVGS.Neutral
                    : SVGS.DefaultCheck
                }
                style={{ paddingRight: 20, paddingLeft: 5 }}
                onClick={() => {
                  const temp = data
                    ?.filter((x: any) => x?.productInCart === 0 && x?.id)
                    .map((x: any) => x?.id);
                  const tempRow = data?.filter(
                    (x: any) => x?.productInCart === 0 && x
                  );
                  if (selectedIds?.length !== 0) {
                    setSelectedIds([]);
                    setSelectedRows([]);
                  } else {
                    setSelectedIds(temp);
                    setSelectedRows(tempRow);
                  }
                }}
              />
              {headerText}
            </>
          ) : (
            headerText
          )}
        </p>
      </div>
    );
  };

  const getValue = (original: any, field: string) => {
    const nestedField = field?.split('.');
    if (nestedField.length > 1) {
      return original[nestedField[0]]
        ? original[nestedField[0]][nestedField[1]]
        : null;
    }
    return original[field];
  };

  const columColors: Partial<Record<ColumnKey, string>> = {
    skuCode: theme.table.underline,
  };
  const defaultColor = theme.text.primary;

  const renderCell = (
    data: { row: Row },
    columnKey: ColumnKey,
    color: string,
    image: JSX.Element | null,
    onClick?: () => void
  ) => {
    const original = data?.row.original;
    const { field, isAdditional } = columnConfig[columnKey];
    const value = getValue(original, field);
    const numbersColumnKeys = [
      'pts',
      'currentStock',
      'cfaInventory',
      'moq',
      'taxCategory',
    ];
    if (isAdditional) {
      return null;
    }
    const productInACart =
      orderLines.find((x: POLineData) => x.productVariantId === original?.id)
        ?.quantity || 0;

    const standardTextStyle = (color: string) => ({
      fontSize: 16,
      color,
      fontFamily: theme.fontConfig.regular.fontFamily,
      textDecoration: field === 'sku' ? 'underline' : undefined,
    });

    const standardCellStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      cursor: field === 'sku' ? 'pointer' : undefined,
      justifyContent: numbersColumnKeys.includes(columnKey)
        ? 'center'
        : 'flex-start',
      width: '100%',
    };

    const renderContent = () => {
      const original = data?.row.original;
      const finalOffers = [
        ...(original?.promotions ?? []),
        ...(original?.collections ?? []),
      ];
      let additionalOffers: any = [];
      additionalOffers = finalOffers.slice(2);
      const handlePopupClick = (id: number) => {
        fetchScheme({
          principalWorkspaceId: sellerWorkspaceId,
          id: id,
        });
      };
      const getValue = (value: any) => {
        switch (field) {
          case 'price':
            return `₹${(value / 100 ?? 0).toFixed(2)}`;
          case 'enabled':
            return (
              <>
                {cfaView ? (
                  <p
                    style={{
                      fontSize: 10,
                      color: value ? '#00C17F' : '#E85B49',
                      backgroundColor: value ? '#64E6BA1A' : '#E85B491A',
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                      padding: 4,
                      flexDirection: 'row',
                      borderRadius: 4,
                      letterSpacing: 1,
                    }}
                  >
                    {value ? 'ACTIVE' : 'INACTIVE'}
                  </p>
                ) : value ? (
                  'ACTIVE'
                ) : (
                  'INACTIVE'
                )}
              </>
            );
          case 'taxCategory.name':
            return value?.includes('_')
              ? `${value?.split('_').slice(1)}%`
              : value;
          default:
            return value;
        }
      };

      switch (field) {
        case '':
          return (
            <AddToCart
              selectedOrder={original}
              isDisabled={
                productInACart === 0
                  ? selectedIds?.includes(data?.row.original?.id)
                    ? true
                    : false
                  : false
              }
            />
          );
        case 'cfaInventory':
          return '-';
        case 'name':
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                paddingLeft: salesView ? 0 : 18,
              }}
            >
              <div
                style={{
                  justifyContent: 'space-between',
                }}
              >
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
                      {titleTruncate(original?.name ?? '-', 30)}
                    </p>
                  }
                  arrow={true}
                  color={'#9399B0'}
                  arrowColor={'#9399B0'}
                  event={'hover'}
                  content={
                    <span
                      style={{
                        color: colors.white.color,
                        fontSize: 16,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      }}
                    >
                      {original?.name}
                    </span>
                  }
                  padding={'10px'}
                  border={{
                    borderRadius: 3,
                  }}
                />
                <div
                  style={{
                    flexDirection: 'row',
                    display: 'flex',
                  }}
                >
                  {original?.isSpecial &&
                    getTag('Special Product', SVGS.Special)}

                  {finalOffers &&
                    finalOffers?.map((collection: any, index: any) => {
                      return (
                        <div style={{ flexDirection: 'row', display: 'flex' }}>
                          {index <= 1 ? (
                            collection?.promotionType === 'buy_x_get_y_free' ||
                            collection?.promotionType === 'product_discount' ? (
                              <CustomPopUp
                                icon={
                                  <>
                                    {getTag(
                                      collection?.promotionType ===
                                        'buy_x_get_y_free'
                                        ? 'Free Product'
                                        : 'Offer',
                                      collection?.promotionType ===
                                        'buy_x_get_y_free'
                                        ? SVGS.Free
                                        : SVGS.offer
                                    )}
                                  </>
                                }
                                arrow={true}
                                event={'click'}
                                handlePopupClick={() => {
                                  handlePopupClick(collection?.id);
                                }}
                                color={theme.tag}
                                arrowColor={'#00000029'}
                                border={{
                                  borderRadius: 4,
                                }}
                                padding={'15px'}
                                content={
                                  <>
                                    {getContent(
                                      schemeResponse?.data?.promotionType ??
                                        '-',
                                      schemeResponse?.data?.name ?? '-',
                                      schemeResponse?.data?.promotionCode ??
                                        '-',
                                      schemeResponse?.data?.skusX ?? '-',
                                      schemeResponse?.data?.pts ?? '-',
                                      schemeResponse?.data?.promotionType ===
                                        'buy_x_get_y_free'
                                        ? schemeResponse?.data?.qtyY ?? '-'
                                        : schemeResponse?.data
                                            ?.discountPercentage ?? '-',
                                      schemeResponse?.data?.minimumQty ?? '-',
                                      '-'
                                    )}
                                  </>
                                }
                              />
                            ) : (
                              <>
                                {_.isString(collection) &&
                                  (collection === 'New'
                                    ? getTag(collection, SVGS.New)
                                    : getTag(collection, SVGS.Folder))}
                              </>
                            )
                          ) : null}
                        </div>
                      );
                    })}
                  <CustomPopUp
                    icon={
                      <span
                        style={{
                          color: theme.text.primary,
                          fontSize: 16,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          textAlign: 'center',
                        }}
                      >
                        {additionalOffers.length >= 1
                          ? original.isSpecial
                            ? `+${additionalOffers.length + 1}`
                            : `+${additionalOffers.length}`
                          : ''}
                      </span>
                    }
                    border={{
                      borderRadius: 4,
                      borderColor: '#C9CCD6',
                      borderWidth: 1,
                      borderStyle: 'solid',
                    }}
                    event={'click'}
                    arrow={false}
                    color={theme.tag}
                    padding={'15px'}
                    content={
                      <View style={{ flexDirection: 'row' }}>
                        {additionalOffers?.map((collection: any) => {
                          return (
                            <div
                              style={{
                                flexDirection: 'row',
                                display: 'flex',
                                margin: 5,
                              }}
                            >
                              {collection?.promotionType ===
                                'buy_x_get_y_free' ||
                              collection?.promotionType === 'product_discount'
                                ? getTag(
                                    collection?.promotionType ===
                                      'buy_x_get_y_free'
                                      ? 'Free Product'
                                      : 'Offer',
                                    collection?.promotionType ===
                                      'buy_x_get_y_free'
                                      ? SVGS.Free
                                      : SVGS.offer
                                  )
                                : _.isString(collection) &&
                                  (collection === 'New'
                                    ? getTag(collection, SVGS.New)
                                    : getTag(collection, SVGS.Folder))}
                            </div>
                          );
                        })}
                      </View>
                    }
                  />
                </div>
              </div>
            </div>
          );
        default:
          return (
            <div style={{ display: 'flex', flexDirection: 'row' }}>
              {image}
              <div style={standardCellStyle} onClick={onClick}>
                <p style={standardTextStyle(color)}>{getValue(value)}</p>
              </div>
            </div>
          );
      }
    };
    return <>{renderContent()}</>;
  };

  const orderLines = useAppSelector(getActivePOOrderLines);

  const columns = Object.keys(columnConfig).map((id) => {
    const key = id as ColumnKey;

    return {
      id,
      header: () => tableHeader(columnConfig[key]),
      cell: (data: { row: Row }) => {
        const productInACart =
          orderLines.find(
            (x: POLineData) => x.productVariantId === data?.row?.original?.id
          )?.quantity || 0;

        return renderCell(
          data,
          key,
          columColors[key] || defaultColor,
          key === 'skuCode' && !(salesView || cfaView) ? (
            <img
              src={
                productInACart === 0
                  ? selectedIds?.includes(data?.row.original?.id)
                    ? SVGS.Checked
                    : SVGS.DefaultCheck
                  : SVGS.DefaultCheck
              }
              style={{ paddingRight: 20, paddingLeft: 5 }}
              onClick={() => {
                productInACart === 0
                  ? selectedIds?.includes(data?.row.original?.id)
                    ? [
                        setSelectedIds(
                          selectedIds.filter(
                            (x) => x !== data?.row.original?.id
                          )
                        ),
                        setSelectedRows(
                          selectedIds.filter(
                            (x) => x !== data?.row.original?.id
                          )
                        ),
                      ]
                    : [
                        setSelectedIds([
                          ...selectedIds,
                          data?.row.original?.id,
                        ]),
                        setSelectedRows([...selectedRows, data?.row.original]),
                      ]
                  : null;
              }}
              alt=""
            />
          ) : null,
          key === 'skuCode'
            ? () => {
                setIsOpen(true);
                setSelectedId(data.row.original.id);
                setActive && setActive(data.row.original?.productInCart === 0);
                setSelectedRows([data.row.original]);
              }
            : undefined
        );
      },
    };
  });

  const requiredColumns =
    (salesView || cfaView) && !addProductsToCart
      ? columns.filter((x) =>
          [
            'skuCode',
            'status',
            'productTitle',
            'pts',
            'taxCategory',
            'category',
            'moq',
            'options',
          ].includes(x.id)
        )
      : columns.filter((x) =>
          [
            'checkBox',
            'skuCode',
            'productTitle',
            'pts',
            'currentStock',
            'cfaInventory',
            'moq',
            'addToCart',
          ].includes(x.id)
        );

  return (
    <View
      style={{
        height: '100%',
      }}
    >
      <AllInclusiveTable columns={requiredColumns} data={data ?? []} />
    </View>
  );
};

export default ProductsList;
