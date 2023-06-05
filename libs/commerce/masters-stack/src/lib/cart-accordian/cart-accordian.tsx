import { SVGS, Tag } from '@zonofi/commerce-design-system';
import {
  CustomAccordianList,
  ThemeContext,
  colors,
  customizeSvg,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import { Text, View } from 'react-native';
import { List } from 'react-native-paper';
import DetailsItem from '../details-item/details-item';

/* eslint-disable-next-line */
export interface CartAccordianProps {}

export const CartAccordian: React.FC<CartAccordianProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [expandedId, setExpandedId] = useState<number | null>(null);

  const accordianView = (id: number, item: any) => {
    return (
      <View
        style={[
          { backgroundColor: theme.primary },
          { flexDirection: 'row', justifyContent: 'space-between' },
          id === expandedId
            ? { borderTopLeftRadius: 8, borderTopRightRadius: 8 }
            : { borderRadius: 8 },
        ]}
      >
        <View>
          {id === 0 && (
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
          )}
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
              <Tag label={item.orderTypeLabel} style={item.orderTypeStyle} />
            </View>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <DetailsItem
            heading="SKU Count"
            value={item.skuCount.toLocaleString()}
            textColor="#893227"
            fontSize={20}
          />
          <DetailsItem
            heading="Quantity"
            value={item.quantity.toLocaleString()}
            textColor="#689C49"
            fontSize={20}
          />
          {item.totalProducts && (
            <DetailsItem
              heading="Mapped Products"
              value={`${item.mappedProducts}/${item.totalProducts}`}
              textColor="#4481B4"
              fontSize={20}
            />
          )}
          <img src={SVGS.ThreeDotsHorizontal} />
          {customizeSvg(SVGS.DownArrow, '#BFC0C2')}
          {id === expandedId ? (
            <img src={SVGS.DownArrow} style={{ transform: 'rotate(180deg)' }} />
          ) : (
            <img src={SVGS.DownArrow} />
          )}
        </View>
      </View>
    );
  };

  const data = [
    {
      title: 'Manual Order',
      createdDate: moment().toISOString(),
      orderTypeLabel: 'Manual Order',
      orderTypeStyle: theme.orderTypeTags.manual,
      skuCount: 142,
      quantity: 42459,
    },
    {
      title: 'PO #XJTDSZTPD3P5VHO3',
      createdDate: moment().toISOString(),
      orderTypeLabel: 'Upload Order',
      orderTypeStyle: theme.orderTypeTags.upload,
      skuCount: 9,
      quantity: 832,
      totalProducts: 9,
      mappedProducts: 8,
    },
  ];

  const displayData = data.map((item, index) => {
    return {
      title: accordianView(index, item),
      content: (
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: 'pink',
            borderBottomLeftRadius: 8,
            borderBottomRightRadius: 8,
          }}
        >
          <Text style={{ color: 'black' }}>{`${index}: ${item.title}`}</Text>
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
