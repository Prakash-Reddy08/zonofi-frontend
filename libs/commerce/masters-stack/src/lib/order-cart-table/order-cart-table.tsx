import { SVGS, Tag } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  CustomPopUp,
  CustomSvg,
  RowData,
  ThemeContext,
  colors,
  getFormattedAmount,
  hash,
  titleTruncate,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useRef, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AddToCart, useReactTableCell } from '@zonofi/seller-utilities';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import { POLineData } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import CartCfaHeader from '../cart-cfa-header/cart-cfa-header';

type Row = Omit<RowData, 'original'> & {
  original: { id: string; name: string; subRows: any[] };
};

const getModifiedOrderData = (order: POLineData[]) => {
  const cfaNames: any = {};
  let seg = 'cfa';
  if (_.isEmpty(order[0]?.CFAId)) {
    seg = 'div';
  }
  if (seg === 'div') {
    order.forEach((currentOrder) => {
      if (!cfaNames[currentOrder.divisionId]) {
        cfaNames[currentOrder.divisionId] = {
          divisionName: currentOrder.divisionName,
          divisionId: currentOrder.divisionId,
          subRows: [{ ...currentOrder }],
        };
      } else {
        cfaNames[currentOrder.divisionId].subRows.push({ ...currentOrder });
      }
    });
  } else {
    order.forEach((currentOrder) => {
      if (!cfaNames[currentOrder.CFAId]) {
        cfaNames[currentOrder.CFAId] = {
          CFA: currentOrder.CFA,
          CFAId: currentOrder.CFAId,
          subRows: [{ ...currentOrder }],
        };
      } else {
        cfaNames[currentOrder.CFAId].subRows.push({ ...currentOrder });
      }
    });
  }

  return Object.values(cfaNames);
};

/* eslint-disable-next-line */
export interface OrderCartTableProps {
  sort: { by: string; direction: string };
  setSort: (state: { by: string; direction: string }) => void;
  orderData: { id: string; name: string; subRows: any[] }[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const OrderCartTable: React.FC<OrderCartTableProps> = ({
  sort,
  setSort,
  orderData,
  columnConfig,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const deleteRef = useRef();
  const [openOptions, setOpenOptions] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const [info, setInfo] = useState(false);

  const getTag = (text: string) => {
    const tagStyles = [
      { backgroundColor: '#DBD1F5', borderColor: '#DBD1F5', text: '#24118A' },
      { backgroundColor: '#EFFBDA', borderColor: '#EFFBDA', text: '#7AA049' },
      { backgroundColor: '#F6DDD4', borderColor: '#F6DDD4', text: '#A38E4E' },
      { backgroundColor: '#DEF0FC', borderColor: '#DEF0FC', text: '#862E29' },
      { backgroundColor: '#FDF6D6', borderColor: '#FDF6D6', text: '#5E9A75' },
      { backgroundColor: '#F9E9D4', borderColor: '#F9E9D4', text: '#8D532F' },
      { backgroundColor: '#F1D5D6', borderColor: '#F1D5D6', text: '#862E29' },
      { backgroundColor: '#F1EFE6', borderColor: '#F1EFE6', text: '#A38E4E' },
      { backgroundColor: '#DFFBEF', borderColor: '#DFFBEF', text: '#5E9A75' },
    ];

    const tagStyle = tagStyles[hash(text, tagStyles.length)];

    return (
      <Tag
        style={{ ...tagStyle, borderRadius: 2 }}
        label={text}
        fontSize={10}
        variant="small"
      />
    );
  };

  const deletePopup = () => {
    return (
      <CustomPopUp
        popupRef={deleteRef}
        icon={
          <View
            style={[
              {
                marginHorizontal: 20,
                borderRadius: 4,
                height: 40,
                width: 40,
              },
              openOptions && {
                ...theme.filterButton.selected,
                borderWidth: 1,
              },
            ]}
          >
            <View style={{ padding: 8 }}>
              <CustomSvg
                svg={SVGS.ThreeDotsHorizontal}
                colors={{
                  fill: openOptions
                    ? theme.filterButton.selected.borderColor
                    : theme.filter.text,
                }}
              />
            </View>
          </View>
        }
        event="click"
        onOpen={() => setOpenOptions(true)}
        onClose={() => setOpenOptions(false)}
        arrow={false}
        color={theme.primary}
        position={['bottom right']}
        content={
          <TouchableOpacity
            style={{ flexDirection: 'row', padding: 16, alignItems: 'center' }}
            onPress={() => setOpenDeleteModal(true)}
          >
            <CustomSvg
              svg={SVGS.DeleteIcon}
              colors={{ fill: theme.text.primary }}
            />
            <Text
              style={[
                { color: theme.text.primary, ...theme.fontConfig.semiBold },
                { fontSize: 16, lineHeight: 21, paddingLeft: 8 },
              ]}
            >
              Delete Custom Orders
            </Text>
          </TouchableOpacity>
        }
      />
    );
  };

  const tableHeader = (headerText: string) => {
    const paddingLeft = headerText === 'SKU Code' ? 30 : 0;
    const sortByList = ['PTS', 'Total'];
    const numberList = ['MOQ', 'Tax (GST)', 'PTS', 'Scheme Savings', 'Total'];
    const justifyContent = numberList.includes(headerText)
      ? 'flex-end'
      : 'flex-start';

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          // width: renderWidth(),
          paddingLeft,
        }}
      >
        <div
          style={{
            fontSize: 14,
            whiteSpace: 'nowrap',
            marginBlockStart: '1em',
            marginBlockEnd: '1em',
            color: colors.manatee.color,
            ...theme.fontConfig.bold,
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
                    setSort({ ...sort, by: 'price' });
                  } else {
                    setSort({ ...sort, by: '' });
                  }
                  if (sort.direction === 'ASC') {
                    setSort({ ...sort, direction: 'DESC' });
                  } else {
                    setSort({ ...sort, direction: 'ASC' });
                  }
                }}
              />
            </>
          ) : headerText === 'MOQ' ? (
            <>
              <div style={{ flexDirection: 'row', display: 'flex' }}>
                {headerText}
                <CustomPopUp
                  icon={
                    <div style={{ marginLeft: 2 }}>
                      <CustomSvg
                        svg={SVGS.Info}
                        colors={{
                          fill: info
                            ? colors.steelBlue.color
                            : colors.manatee.color,
                        }}
                      />
                    </div>
                  }
                  event="click"
                  arrow={true}
                  color={theme.primary}
                  onOpen={() => setInfo(true)}
                  onClose={() => setInfo(false)}
                  content={
                    <View
                      style={[
                        { backgroundColor: theme.primary },
                        {
                          padding: 16,
                          width: 250,
                          shadowColor: colors.black.color,
                          shadowOpacity: 0.08,
                          shadowRadius: 12,
                          shadowOffset: { height: 4, width: 0 },
                        },
                      ]}
                    >
                      <Text
                        style={[
                          {
                            ...theme.fontConfig.bold,
                            color: theme.filter.text,
                          },
                          { letterSpacing: 1, fontSize: 10 },
                        ]}
                      >
                        {'MOQ INFO'}
                      </Text>
                      <Text
                        style={{
                          ...theme.fontConfig.regular,
                          fontSize: 16,
                          color: theme.text.primary,
                          paddingTop: 12,
                        }}
                      >
                        When any scheme is applied MOQ displays scheme related
                        values. Incase if any scheme isn’t applicable product
                        MOQ will be displayed.
                      </Text>
                    </View>
                  }
                />
              </div>
            </>
          ) : (
            headerText
          )}
        </div>
      </div>
    );
  };

  // const columns = [
  //   {
  //     id: 'sku-code',
  //     header: () => tableHeader('SKU Code'),
  //     cell: (dataa: { row: Row }) => {
  //       const data: POLineData = dataa?.row.original;
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             paddingLeft: 30,
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               color: theme.table.underline,
  //               textDecoration: 'underline',
  //             }}
  //           >
  //             {data?.product?.sku ?? '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'product-title',
  //     header: () => tableHeader('Product Title'),
  //     cell: (dataa: { row: Row }) => {
  //       const data: POLineData = dataa.row.original;
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             alignItems: 'center',
  //           }}
  //         >
  //           <div
  //             style={{
  //               justifyContent: 'space-between',
  //             }}
  //           >
  //             {data?.product?.description?.length < 20 ? (
  //               <p
  //                 style={{
  //                   fontSize: 16,
  //                   color: theme.text.primary,
  //                   fontFamily: theme.fontConfig.regular.fontFamily,
  //                   padding: 0,
  //                   margin: 0,
  //                   marginBottom: 3,
  //                 }}
  //               >
  //                 {data?.product?.description ?? '-'}
  //               </p>
  //             ) : (
  //               <CustomPopUp
  //                 icon={
  //                   <p
  //                     style={{
  //                       fontSize: 16,
  //                       color: theme.text.primary,
  //                       fontFamily: theme.fontConfig.regular.fontFamily,
  //                       padding: 0,
  //                       margin: 0,
  //                       marginBottom: 3,
  //                     }}
  //                   >
  //                     {titleTruncate(data?.product?.description ?? '-', 20)}
  //                   </p>
  //                 }
  //                 arrow={true}
  //                 color={'#9399B0'}
  //                 event={'hover'}
  //                 content={
  //                   <span
  //                     style={{
  //                       color: colors.white.color,
  //                       fontSize: 16,
  //                       fontFamily: theme.fontConfig.regular.fontFamily,
  //                     }}
  //                   >
  //                     {data?.product?.description}
  //                   </span>
  //                 }
  //                 padding={'10px'}
  //                 border={{
  //                   borderRadius: 3,
  //                 }}
  //               />
  //             )}
  //             <div
  //               style={{
  //                 flexDirection: 'row',
  //                 display: 'flex',
  //               }}
  //             >
  //               {data.promotionId !== 0 && (
  //                 <OfferTooltip
  //                   offerApplied={true}
  //                   promotionId={data.promotionId}
  //                 />
  //               )}
  //             </div>
  //           </div>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'division',
  //     header: () => tableHeader('Division'),
  //     cell: (dataa: { row: Row }) => {
  //       const data: POLineData = dataa.row.original;
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             alignItems: 'center',
  //           }}
  //         >
  //           {getTag(data.divisionName)}
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'pts',
  //     header: () => tableHeader('PTS'),
  //     cell: (dataa: { row: Row }) => {
  //       const data: POLineData = dataa?.row.original;
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-end',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.unitPrice
  //               ? `${getFormattedAmount(Number(data?.unitPrice) / 100)}`
  //               : '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'tax',
  //     header: () => tableHeader('Tax (GST)'),
  //     cell: (dataa: { row: Row }) => {
  //       const data: POLineData = dataa?.row.original;
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-end',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {`${getFormattedAmount(
  //               (Number(data.linePriceWithTax) - Number(data.linePrice)) / 100
  //             )}`}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'promotion',
  //     header: () => tableHeader('Scheme Savings'),
  //     cell: (dataa: { row: Row }) => {
  //       const data: POLineData = dataa?.row.original;
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-end',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: colors.middleGreen.color,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {Number(data?.linePrice) - Number(data.discountedLinePrice) > 0
  //               ? `${getFormattedAmount(
  //                   (Number(data?.linePrice) -
  //                     Number(data.discountedLinePrice)) /
  //                     100
  //                 )}`
  //               : '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'total',
  //     header: () => tableHeader('Total'),
  //     cell: (dataa: { row: Row }) => {
  //       const data = dataa.row.original;
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-end',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.proratedLinePriceWithTax
  //               ? `${getFormattedAmount(
  //                   Number(data?.proratedLinePriceWithTax) / 100
  //                 )}`
  //               : '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'moq',
  //     header: () => tableHeader('MOQ'),
  //     cell: (dataa: { row: Row }) => {
  //       const data: POLineData = dataa?.row.original;
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-end',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.product?.MOQ ?? '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'options',
  //     header: () => tableHeader('Ordered Qty'),
  //     cell: (dataa: { row: Row }) => {
  //       const data = dataa?.row.original;
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             // justifyContent: 'flex-end',
  //           }}
  //         >
  //           <AddToCart
  //             selectedOrder={{ id: data.productVariantId, ...data.product }}
  //             minWidth={150}
  //           />
  //         </div>
  //       );
  //     },
  //   },
  // ];

  // const CfaView = ({ row }: { row: Row }) => {
  //   const cfaColors = [
  //     {
  //       background: '#E3FEFE', //light blue
  //       darkThemeBackground: 'rgb(121 213 213)',
  //       tagColor: '#65A49E',
  //       tagBackground: 'rgba(101, 164, 158, 0.1)',
  //     },
  //     {
  //       background: '#F6DDD4', // light brown
  //       darkThemeBackground: 'rgb(220 187 175)',
  //       tagColor: '#8D532F',
  //       tagBackground: 'rgba(141, 83, 47, 0.1)',
  //     },
  //     {
  //       background: '#FDF6D6', // light yellow
  //       darkThemeBackground: 'rgb(201 189 134)',
  //       tagColor: '#957F39',
  //       tagBackground: 'rgb(149, 127, 57, 0.1)',
  //     },
  //     {
  //       background: '#EFFBDA', // light green
  //       tagColor: '#7AA049',
  //       tagBackground: 'rgb(122, 160, 73, 0.1)',
  //       darkThemeBackground: 'rgb(172 193 134)',
  //     },
  //   ];

  //   return (
  //     <div
  //       style={{
  //         boxSizing: 'border-box',
  //         width: 'max-content',
  //         display: 'flex',
  //         flexDirection: 'row',
  //         alignItems: 'center',
  //         height: 32,
  //         marginLeft: 15,
  //         marginTop: 10,
  //         backgroundColor:
  //           theme.primary === '#000000'
  //             ? cfaColors[row.index % cfaColors.length].darkThemeBackground
  //             : cfaColors[row.index % cfaColors.length].background,
  //         gap: 10,
  //         paddingRight: 10,
  //         borderRadius: '4px 4px 0px 0px',
  //       }}
  //     >
  //       <div
  //         style={{
  //           height: '100%',
  //           width: 12,
  //           display: 'flex',
  //           flexDirection: 'column',
  //           justifyContent: 'center',
  //           alignItems: 'center',
  //           background: `${
  //             cfaColors[row.index % cfaColors.length].tagBackground
  //           } 0% 0% no-repeat padding-box`,
  //         }}
  //       >
  //         <span
  //           style={{
  //             writingMode: 'vertical-rl',
  //             transform: 'rotate(180deg)',
  //             fontSize: 10,
  //             fontFamily: theme.fontConfig.regular.fontFamily,
  //             color: cfaColors[row.index % cfaColors.length].tagColor,
  //             fontWeight: 'bold',
  //           }}
  //         >
  //           {_.isEmpty(orderData[0].CFAId) ? 'DIV' : 'CFA'}
  //         </span>
  //       </div>
  //       <span
  //         style={{
  //           fontSize: 16,
  //           fontFamily: theme.fontConfig.regular.fontFamily,
  //           color: theme.table.underline,
  //           textDecoration: 'underline',
  //         }}
  //       >
  //         {_.isEmpty(orderData[0].CFAId)
  //           ? row.original.subRows[0].divisionName
  //           : row.original.subRows[0].CFA}
  //       </span>
  //       |{' '}
  //       <span
  //         style={{
  //           fontSize: 16,
  //           fontFamily: theme.fontConfig.regular.fontFamily,
  //           color: theme.text.primary,
  //           fontWeight: 'bold',
  //         }}
  //       >
  //         {row.original.subRows.length > 1
  //           ? `${row.original.subRows.length} SKU's`
  //           : `${row.original.subRows.length} SKU`}
  //       </span>
  //       <div style={{ cursor: 'pointer' }}>
  //         <Icon type="antdesign" name="delete" color="black" size={15} />{' '}
  //       </div>
  //       <div
  //         onClick={() => {
  //           row.toggleExpanded();
  //         }}
  //         style={{
  //           cursor: 'pointer',
  //         }}
  //       >
  //         {row.getIsExpanded() ? (
  //           <Icon type="antdesign" name="up" color="black" size={15} />
  //         ) : (
  //           <Icon type="antdesign" name="down" color="black" size={15} />
  //         )}
  //       </div>
  //     </div>
  //   );
  // };

  const CfaView = ({ row }: { row: Row }) => {
    return (
      <CartCfaHeader
        cfaName={row.original.name}
        skuCount={row.original.subRows.length ?? 0}
        expanded={row.getIsExpanded()}
      />
    );
  };

  const columns = useReactTableCell(
    columnConfig,
    (val: string) => setSort({ ...sort, by: val }),
    sort.direction,
    (val: string) => setSort({ ...sort, direction: val }),
    SVGS.SortIcon,
    () => {}
  );

  console.log(columnConfig, columns, 'OrderCartTable');
  return (
    <AllInclusiveTable
      columns={columns}
      data={orderData}
      ExpandableComponent={CfaView}
      isExpandable={true}
    />
  );
};

export default OrderCartTable;
