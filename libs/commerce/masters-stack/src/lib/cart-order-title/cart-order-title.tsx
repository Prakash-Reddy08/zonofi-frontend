import {
  CustomPopUp,
  ThemeContext,
  colors,
  customizeSvg,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import DetailsItem from '../details-item/details-item';
import { SVGS } from '@zonofi/commerce-design-system';
import { CartOrder } from '../extended-orders-cart/extended-orders-cart';
import _ from 'lodash';
import OrderStatusTags from '../order-status-tags/order-status-tags';

/* eslint-disable-next-line */
export interface CartOrderTitleProps {
  expandedId: number | null;
  id: number;
  item: CartOrder;
}

export const CartOrderTitle: React.FC<CartOrderTitleProps> = ({
  expandedId,
  id,
  item,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [open, setOpen] = useState(false);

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
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        arrow={false}
        color={theme.primary}
        position={['bottom right']}
        content={
          <TouchableOpacity
            style={{ flexDirection: 'row', padding: 16, alignItems: 'center' }}
            onPress={() => {}}
          >
            {customizeSvg(SVGS.DeleteIcon, { fill: theme.text.primary })}
            <Text
              style={[
                { color: theme.text.primary, ...theme.fontConfig.semiBold },
                { fontSize: 16, lineHeight: 21, paddingLeft: 8 },
              ]}
            >
              Delete PO
            </Text>
          </TouchableOpacity>
        }
      />
    );
  };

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
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          flex: 1,
          paddingHorizontal: 24,
        }}
      >
        <View>
          <Text
            style={[
              { color: theme.text.primary, ...theme.fontConfig.bold },
              { fontSize: 20, lineHeight: 27 },
            ]}
          >
            {item?.title}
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
              {`Created on ${moment(item?.createdDate).format(
                'DD/MM/YYYY, hh:mm A'
              )}`}
            </Text>
            {item?.templateFound === false && (
              <OrderStatusTags
                orderStatus={'TEMPLATE NOT FOUND'}
                inList={false}
              />
            )}
            {item?.ticketCreated === true && (
              <OrderStatusTags orderStatus={'TICKET CREATED'} inList={false} />
            )}
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ marginHorizontal: 6, minWidth: 111 }}>
            <DetailsItem
              heading="SKU Count"
              value={item?.skuCount?.toLocaleString() ?? '-'}
              textColor="#893227"
              fontSize={20}
            />
          </View>
          <View style={{ marginHorizontal: 6, minWidth: 111 }}>
            <DetailsItem
              heading="Quantity"
              value={item?.quantity?.toLocaleString() ?? '-'}
              textColor="#689C49"
              fontSize={20}
            />
          </View>
          {item?.orderType !== 'manual' && (
            <View style={{ marginHorizontal: 6, minWidth: 111 }}>
              <DetailsItem
                heading="Mapped Products"
                value={`${item?.totalProducts}/${item?.totalProducts}`}
                textColor="#4481B4"
                fontSize={20}
              />
            </View>
          )}
          {deletePopup()}
          {item?.orderType !== 'manual' &&
            renderArrow(
              id,
              !_.isUndefined(item?.totalProducts) && item?.totalProducts === 0
            )}
        </View>
      </View>
    </View>
  );
};

export default CartOrderTitle;
