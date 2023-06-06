import { SVGS, Tag } from '@zonofi/commerce-design-system';
import {
  CustomAccordianList,
  CustomPopUp,
  ThemeContext,
  colors,
  customizeSvg,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import { Text, View } from 'react-native';
import DetailsItem from '../details-item/details-item';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import AddToCart from '../add-to-cart/add-to-cart';

/* eslint-disable-next-line */
export interface CartAccordianProps {}

export const CartAccordian: React.FC<CartAccordianProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [expandedId, setExpandedId] = useState<number | null>(null);

  const renderManualMark = (id: number) => {
    return (
      <View
        style={[
          {
            backgroundColor: theme.orderTypeTags.reorder.text,
          },
          {
            width: 8,
            borderTopLeftRadius: 8,
          },
          id !== expandedId && { borderBottomLeftRadius: 8 },
        ]}
      />
    );
  };

  const renderArrow = (id: number, disabled: boolean) => {
    if (disabled)
      return customizeSvg(SVGS.DownArrow, {
        fill: colors.grey.color,
        stroke: colors.grey.color,
      });
    if (id === expandedId)
      return (
        <img src={SVGS.DownArrow} style={{ transform: 'rotate(180deg)' }} />
      );
    return <img src={SVGS.DownArrow} />;
  };

  const deletePopup = () => {
    const [open, setOpen] = useState(false);
    return (
      <CustomPopUp
        icon={
          <View
            style={[
              {
                marginHorizontal: 20,
                borderRadius: 4,
                height: 40,
                width: 40,
              },
              open && {
                backgroundColor: colors.steelBlue.opacity10,
                borderColor: colors.chineseWhite.primary,
                borderWidth: 1,
              },
            ]}
          >
            <img src={SVGS.ThreeDotsHorizontal} style={{ margin: 8 }} />
          </View>
        }
        event="click"
        border={{
          borderWidth: undefined,
          borderColor: undefined,
          borderRadius: undefined,
          borderStyle: undefined,
        }}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        arrow={false}
      />
    );
  };

  const accordianView = (id: number, item: any) => {
    return (
      <View
        style={[
          { flexDirection: 'row' },
          id === expandedId
            ? [
                { borderTopLeftRadius: 8, borderTopRightRadius: 8 },
                { backgroundColor: theme.accordian.openTitleBackground },
              ]
            : [
                { borderRadius: 8 },
                { backgroundColor: theme.accordian.closeTitleBackground },
              ],
        ]}
      >
        {item.orderType === 'manual' && renderManualMark(id)}
        <View
          style={[
            {
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
            },
            item.orderType === 'manual'
              ? { paddingLeft: 16, paddingRight: 24 }
              : { paddingHorizontal: 24 },
          ]}
        >
          <View>
            <Text
              style={[
                { color: theme.text.primary, ...theme.fontConfig.bold },
                { fontSize: 20, lineHeight: 27 },
              ]}
            >
              {item.title}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={[
                  {
                    color: theme.disabledButton.text,
                    ...theme.fontConfig.regular,
                  },
                  { fontSize: 14, lineHeight: 20 },
                ]}
              >
                {`Created on ${moment(item.createdDate).format(
                  'DD/MM/YYYY, hh:mm A'
                )}`}
              </Text>
              <OrderTypeTag orderType={item.orderType} />
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ marginHorizontal: 6, minWidth: 111 }}>
              <DetailsItem
                heading="SKU Count"
                value={item.skuCount.toLocaleString()}
                textColor="#893227"
                fontSize={20}
              />
            </View>
            <View style={{ marginHorizontal: 6, minWidth: 111 }}>
              <DetailsItem
                heading="Quantity"
                value={item.quantity.toLocaleString()}
                textColor="#689C49"
                fontSize={20}
              />
            </View>
            {item.orderType !== 'manual' && (
              <View style={{ marginHorizontal: 6, minWidth: 111 }}>
                <DetailsItem
                  heading="Mapped Products"
                  value={`${item.mappedProducts}/${item.totalProducts}`}
                  textColor="#4481B4"
                  fontSize={20}
                />
              </View>
            )}
            {deletePopup()}
            {renderArrow(id, false)}
          </View>
        </View>
      </View>
    );
  };

  const data = [
    {
      title: 'Manual Order',
      createdDate: moment().toISOString(),
      orderType: 'manual',
      skuCount: 142,
      quantity: 42459,
    },
    {
      title: 'PO #XJTDSZTPD3P5VHO3',
      createdDate: moment().toISOString(),
      orderType: 'upload',
      skuCount: 9,
      quantity: 832,
      totalProducts: 9,
      mappedProducts: 8,
    },
    {
      title: 'PO #38D8F4238D8F4249',
      createdDate: moment().toISOString(),
      orderType: 'upload',
      skuCount: 50,
      quantity: 7538,
      totalProducts: 50,
      mappedProducts: 48,
    },
  ];

  const displayData = data.map((item, index) => {
    return {
      title: accordianView(index, item),
      content: (
        <View
          style={{
            flexDirection: 'row',
            borderBottomLeftRadius: 8,
            borderBottomRightRadius: 8,
            backgroundColor: 'white',
          }}
        >
          <Text style={{ color: 'black' }}>{`${index}: ${item.title}`}</Text>
          <AddToCart />
        </View>
      ),
    };
  });

  return (
    <CustomAccordianList
      activeItem={expandedId}
      setActiveItem={setExpandedId}
      data={displayData}
      spacing={6}
    />
  );
};

export default CartAccordian;
