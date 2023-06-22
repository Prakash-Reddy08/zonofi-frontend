/* eslint-disable-next-line */
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import {
  colors,
  ReactTable,
  ThemeContext,
  titleTruncate,
  AllInclusiveTable,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetSchemeQuery,
  ProductVariants,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { CustomPopUp, SVGS } from '@zonofi/commerce-design-system';
import AddToCart from '../add-to-cart/add-to-cart';
import { da } from 'date-fns/locale';

export interface ProductsListProps {
  data: any;
  setIsOpen: (state: boolean) => void;
  setSelectedId: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  selectedRows:any[];
  setSelectedRows:(row:any) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  filterApply: boolean;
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
  filterApply,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = pricipalWorkspaceDetails?.sellerId;
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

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
        {icon && <img src={icon} style={{ padding: 3 }} />}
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
          <View
            style={{ flexDirection: 'row', paddingRight: 15 }}
          >
            {getData('Scheme Code', code)}
          </View>
          {getData('SKU Code', sku)}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{ flexDirection: 'row', paddingRight: 15 }}
          >
            {getData('PTS', pts)}
          </View>
          {type === 'buy_x_get_y_free'
            ? getData('FreeQty', discount)
            : getData('Discount', discount)}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{ flexDirection: 'row', paddingRight: 15 }}
          >
            {getData('min Qty', minQty)}
          </View>
          {getData('max Qty', maxQty)}
        </View>
      </View>
    );
  };
  const tableHeader = (headerText: string) => {
    // const renderWidth = () => {
    //   switch (headerText) {
    //     case 'SKU Code':
    //       return editIcon ? '15vw' : '20vw';
    //     case 'Status':
    //       return '10vw';
    //     case 'Product Title':
    //       return editIcon ? '21vw' : '23vw';
    //     case 'PTS':
    //       return editIcon ? '8vw' : '8vw';
    //     case 'Tax Category':
    //       return '12vw';
    //     case 'Category':
    //       return '12vw';
    //     case 'MOQ':
    //       return editIcon ? '10vw' : '5vw';
    //     case 'Current Stock':
    //       return '7vw';
    //     case 'CFA Inventory':
    //       return '9vw';
    //     case 'Action':
    //       return '8vw';
    //     case '':
    //       return '3vw';
    //     default:
    //       return '6vw';
    //   }
    // };
    const paddingLeft =
      headerText === 'Product Title' ? (editIcon ? 0 : 18) : 0;
    const sortByList = ['Tax Category', 'PTS'];
    const selectAll = headerText === 'SKU Code';
    const numberList = ['PTS', 'Current Stock', 'MOQ', 'Tax Category'];
    const justifyContent = numberList.includes(headerText)
      ? 'flex-start'
      : 'flex-start';
    console.log("data", data)
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          // width: renderWidth(),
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
              />
            </>
          ) : (
            <>
              {!selectAll ? (
                <>{headerText}</>
              ) : (
                <>
                  {!editIcon ? (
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
                          const temp = data?.map((x: any) => x?.id);
                          if (selectedIds?.length !== 0) {
                            setSelectedIds([]);
                          } else {
                            setSelectedIds(temp);
                          }
                        }}
                      />
                      {headerText}
                    </>
                  ) : (
                    <>{headerText}</>
                  )}
                </>
              )}
            </>
          )}
        </p>
      </div>
    );
  };
  const columns = [
    {
      id: 'sku-code',
      header: () => tableHeader('SKU Code'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        console.log("original",original)
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',

            }}
          >
            {!editIcon && (
              // eslint-disable-next-line jsx-a11y/alt-text
              <img
                src={
                  selectedIds?.includes(original?.id)
                    ? SVGS.Checked
                    : SVGS.DefaultCheck
                }
                style={{ paddingRight: 20, paddingLeft: 5 }}
                onClick={() => {
                  selectedIds?.includes(original?.id)
                    ? [
                      setSelectedIds(selectedIds.filter((x) => x !== original?.id)),
                      setSelectedRows(selectedIds.filter((x) => x !== original?.id))
                    ]
                    :
                    [
                      setSelectedIds([...selectedIds, original?.id]),
                      setSelectedRows([...selectedRows, original]),
                    ]
                }}
              />
            )}
            <p
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.table.underline,
                textDecoration: 'underline',
              }}
              onClick={() => {
                setIsOpen(true);
                setSelectedId(original.id);
              }}
            >
              {original?.sku}
            </p>
          </div>
        );
      },
    },
    {
      id: 'status',
      header: () => tableHeader('Status'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',

            }}
          >
            <p
              style={{
                fontSize: 9,
                color: original?.enabled ? '#00C17F' : '#E85B49',
                backgroundColor: original?.enabled ? '#64E6BA1A' : '#E85B491A',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                padding: 4,
              }}
            >
              {original?.enabled ? 'ACTIVE' : 'INACTIVE'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'product-title',
      header: () => tableHeader('Product Title'),
      cell: (data: { row: Row }) => {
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

        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',

              alignItems: 'center',
              paddingLeft: editIcon ? 0 : 18,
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
                {original?.isSpecial && getTag('Special Product', SVGS.Special)}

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
                                    schemeResponse?.data?.promotionType ?? '-',
                                    schemeResponse?.data?.name ?? '-',
                                    schemeResponse?.data?.promotionCode ?? '-',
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
                        ) : (
                          <></>
                        )}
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
                            {collection?.promotionType === 'buy_x_get_y_free' ||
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
      },
    },
    {
      id: 'pts',
      header: () => tableHeader('PTS'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',

            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {`₹${(original?.price / 100 ?? 0).toFixed(2)}`}
            </p>
          </div>
        );
      },
    },
    {
      id: 'current-stock',
      header: () => tableHeader('Current Stock'),
      cell: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',

            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.stock ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'tax-category',
      header: () => tableHeader('Tax Category'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',

            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {original?.taxCategory?.name?.includes('_')
                ? `${original?.taxCategory?.name?.split('_').slice(1)}%`
                : original?.taxCategory?.name}
            </p>
          </div>
        );
      },
    },
    {
      id: 'cfa-inventory',
      header: () => tableHeader('CFA Inventory'),
      cell: (data: { row: Row }) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',

            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {'-'}
            </p>
          </div>
        );
      },
    },
    // {
    //   id: 'category',
    //   header: () => tableHeader('Category'),
    //   cell: (data: {row : Row}) => {
    //     return (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'flex-start',
    //           width: '12vw',
    //         }}
    //       >
    //         <p
    //           style={{
    //             fontSize: 16,
    //             color: theme.text.primary,
    //             fontFamily: theme.fontConfig.regular.fontFamily,
    //           }}
    //         >
    //           {'-'}
    //         </p>
    //       </div>
    //     );
    //   },
    // },
    {
      id: 'moq',
      header: () => tableHeader('MOQ'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <p
            style={{
              fontSize: 16,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {original?.minOrderQty}
          </p>
        );
      },
    },
    {
      id: 'addToCart',
      header: () => tableHeader('Action'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (

          <AddToCart selectedOrder={original} />
        );
      },
    },

    // {
    //   id: 'options',
    //   header: () => tableHeader(''),
    //   cell: (data: any) => {
    //     return (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'flex-end',
    //           width: '3vw',
    //         }}
    //       >
    //         <Popup
    //           trigger={
    //             <View>
    //               <Icon
    //                 type={'feather'}
    //                 name={'more-vertical'}
    //                 color={colors.manatee.color}
    //                 size={25}
    //               />
    //             </View>
    //           }
    //           on={['click']}
    //           position={['bottom right', 'top right']}
    //           closeOnDocumentClick
    //           contentStyle={{ zIndex: 1500 }}
    //           arrowStyle={{ color: theme.tag }}
    //         >
    //           <div
    //             style={{
    //               backgroundColor: theme.tag,
    //               borderRadius: '4px',
    //               borderColor: '#C9CCD6',
    //               padding: '15px',
    //               borderWidth: 1,
    //               justifyContent: 'center',
    //               alignItems: 'center',
    //             }}
    //           >
    //             <p
    //               style={{
    //                 fontSize: 16,
    //                 color: theme.text.primary,
    //                 fontFamily: theme.fontConfig.regular.fontFamily,
    //                 borderColor: '#C9CCD6',
    //                 borderWidth: 1,
    //               }}
    //             >
    //               {data?.enabled ? 'Deactivate' : 'Activate'}
    //             </p>
    //           </div>
    //         </Popup>
    //       </div>
    //     );
    //   },
    // },
  ];

  const requiredColumns = editIcon
    ? columns.filter((x) =>
      [
        'sku-code',
        'status',
        'product-title',
        'pts',
        'tax-category',
        'category',
        'moq',
        'options',
      ].includes(x.id)
    )
    : columns.filter((x) =>
      [
        'check-box',
        'sku-code',
        'product-title',
        'pts',
        'current-stock',
        'cfa-inventory',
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
      <AllInclusiveTable
        columns={requiredColumns}
        data={data ?? []}
      // isCustomer={false}
      // navigation={() => {}}
      // excludeColumnIds={['addToCart']}
      // rowBorder={true}
      // overrideStyles={{
      //   tbodyStyles: {
      //     marginBottom: 0,
      //   },
      // }}
      />
    </View>
  );
};

export default ProductsList;
