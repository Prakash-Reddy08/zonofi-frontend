import {
  CustomPopUp,
  Strings,
  ThemeContext,
  colors,
  customizeSvg,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import DetailsItem from '../details-item/details-item';
import { SVGS, Tag } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import { PoFile } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface CartOrderTitleProps {
  expandedId: number[];
  id: number;
  item: PoFile;
  selectedIds: number[];
  setSelectedIds: (val: number[]) => void;
  cartType: 'unified' | 'mini';
}

export const CartOrderTitle: React.FC<CartOrderTitleProps> = ({
  expandedId,
  id,
  item,
  selectedIds,
  setSelectedIds,
  cartType,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [open, setOpen] = useState(false);
  const fontSize = cartType === 'mini' ? 16 : 20;
  const font =
    cartType === 'mini' ? theme.fontConfig.regular : theme.fontConfig.bold;

  const renderArrow = (id: number, disabled: boolean) => {
    if (disabled)
      return customizeSvg(SVGS.DownArrow, {
        fill: colors.grey.color,
        stroke: colors.grey.color,
      });
    if (expandedId.includes(id))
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
                ...theme.filterButton.selected,
                borderWidth: 1,
              },
            ]}
          >
            <View style={{ padding: 8 }}>
              {customizeSvg(SVGS.ThreeDotsHorizontal, {
                fill: open
                  ? theme.filterButton.selected.borderColor
                  : theme.filter.text,
              })}
            </View>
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

  const renderSelection = () => {
    return (
      <img
        src={selectedIds?.includes(id) ? SVGS.CheckedBig : SVGS.UncheckedBig}
        onClick={() => {
          selectedIds?.includes(id)
            ? setSelectedIds(selectedIds.filter((x) => x !== id))
            : setSelectedIds([...selectedIds, id]);
        }}
        style={{ marginLeft: 24 }}
      />
    );
  };

  const getTags = () => {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginLeft: cartType === 'mini' ? -4 : 0,
        }}
      >
        {item?.status !== 'MAPPED' && (
          <Tag
            style={theme.orderStatusTags.cancelled}
            label={'TEMPLATE NOT FOUND'}
            letterSpacing={true}
            borderless={true}
          />
        )}
        {/* {item?.ticketCreated === true && (
          <Tag
            style={theme.orderStatusTags.waiting}
            label={'TICKET CREATED'}
            letterSpacing={true}
            borderless={true}
            iconRight={customizeSvg(SVGS.Info, {
              fill: theme.orderStatusTags.waiting.text,
            })}
          />
        )} */}
      </View>
    );
  };

  const isOfferMissed = false;

  return (
    <View
      style={[
        { flexDirection: 'row' },
        expandedId.includes(id)
          ? [
              { borderTopLeftRadius: 8, borderTopRightRadius: 8 },
              { backgroundColor: theme.accordian.openTitleBackground },
            ]
          : [
              { borderRadius: 8 },
              { backgroundColor: theme.accordian.closeTitleBackground },
              selectedIds.includes(id) && {
                borderColor: theme.filterButton.selected.borderColor,
                borderWidth: 1,
              },
            ],
      ]}
    >
      {/* {renderSelection()} */}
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
              cartType === 'mini'
                ? { fontSize: 16, lineHeight: 21 }
                : { fontSize: 20, lineHeight: 27 },
            ]}
          >
            {`PO #${item?.number}`}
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
              {`Created on ${moment(item?.uploadedDate).format(
                cartType === 'mini' ? 'DD/MM/YYYY' : 'DD/MM/YYYY, hh:mm A'
              )}${cartType === 'unified' && isOfferMissed ? ' | ' : ''}`}
            </Text>
            {cartType === 'unified' && isOfferMissed && (
              <Text
                style={[
                  {
                    color: theme.status.danger,
                    ...theme.fontConfig.bold,
                  },
                  { fontSize: 14, lineHeight: 20 },
                ]}
              >
                {`Offer Missed`}
              </Text>
            )}
            {cartType === 'unified' && getTags()}
          </View>
          {cartType === 'mini' && getTags()}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View
            style={{
              marginHorizontal: 6,
              minWidth: cartType === 'mini' ? 80 : 111,
            }}
          >
            <DetailsItem
              heading="Mapped Products"
              value={`${item?.skuCount ?? 0}/${item?.skuCount ?? 0}`}
              textColor={colors.steelBlue.color}
              valueFontSize={fontSize}
              headingFont={font}
            />
          </View>
          <View
            style={{
              marginHorizontal: 6,
              minWidth: cartType === 'mini' ? 80 : 111,
            }}
          >
            <DetailsItem
              heading="Total Amount"
              value={
                item?.totalWithTax
                  ? Strings.AMOUNT_RUPPES.replace(
                      'X',
                      item?.totalWithTax?.toLocaleString()
                    )
                  : '-'
              }
              valueFontSize={fontSize}
              headingFont={font}
            />
          </View>
          {deletePopup()}
          {renderArrow(id, _.isUndefined(item.lines) || _.isEmpty(item.lines))}
        </View>
      </View>
    </View>
  );
};

export default CartOrderTitle;
