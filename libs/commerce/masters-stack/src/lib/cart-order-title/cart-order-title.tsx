import {
  CustomPopUp,
  CustomSvg,
  ErrorVariants,
  Strings,
  ThemeContext,
  colors,
  Tag,
  DetailsItem,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useMemo, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  PoFile,
  dispatch,
  showToast,
  updateDeletePOFileId,
} from '@zonofi/seller-rtk-store';
import DeleteWarningModal from '../delete-warning-modal/delete-warning-modal';
import OrderStatusTags from '../order-status-tags/order-status-tags';

/* eslint-disable-next-line */
export interface CartOrderTitleProps {
  expandedId: number[];
  id: number;
  item: PoFile;
  selectedIds: string[];
  setSelectedIds: (val: string[]) => void;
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

  const [openOptions, setOpenOptions] = useState(false);
  const [openWarningModal, setOpenWarningModal] = useState(false);

  const deleteRef = useRef();

  const fontSize = cartType === 'mini' ? 16 : 20;
  const font =
    cartType === 'mini' ? theme.fontConfig.regular : theme.fontConfig.bold;

  const isNullOrUndefined = (value: string | number | undefined) =>
    _.isNull(value) || _.isUndefined(value);

  const warningMessage = (
    <Text>
      Are you sure you want to delete this{' '}
      <strong>{item?.number ? `PO#${item.number}` : 'PO#-'}</strong> Order,
      containing <strong>{`${item?.skuCount}`} SKUs.</strong>
    </Text>
  );

  const renderArrow = (id: number, disabled: boolean) => {
    if (disabled)
      return (
        <CustomSvg
          svg={SVGS.DownArrow}
          colors={{
            fill: colors.grey.color,
            stroke: colors.grey.color,
          }}
        />
      );
    if (expandedId.includes(id))
      return (
        <img
          src={SVGS.DownArrow}
          style={{ transform: 'rotate(180deg)' }}
          alt=""
        />
      );
    return <img src={SVGS.DownArrow} alt="" />;
  };

  const deletePOHandler = () => {
    setOpenWarningModal(false);
    if (isNullOrUndefined(item.id) || _.isEmpty(item.id)) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'PO Id. should not be Null or Empty',
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    } else {
      dispatch(updateDeletePOFileId(String(item.id)));
    }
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
                height: 35,
                width: 35,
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
            onPress={() => setOpenWarningModal(true)}
            disabled={item?.freshdeskTicketId ? true : false}
          >
            <CustomSvg
              svg={SVGS.DeleteIcon}
              colors={{
                fill: item?.freshdeskTicketId
                  ? theme.disabledButton.text
                  : theme.text.primary,
              }}
            />
            <Text
              style={[
                {
                  color: item?.freshdeskTicketId
                    ? theme.disabledButton.text
                    : theme.text.primary,
                  ...theme.fontConfig.semiBold,
                },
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
      <TouchableOpacity
        onPress={(e) => {
          e.stopPropagation();
          selectedIds?.includes(item.id)
            ? setSelectedIds(selectedIds.filter((x) => x !== item.id))
            : setSelectedIds([...selectedIds, item.id]);
        }}
        style={{ marginLeft: 24 }}
        disabled={!item.lines?.some((x) => x.status === 'ORDER_CREATED')}
      >
        <Image
          source={{
            uri: selectedIds?.includes(item.id)
              ? SVGS.CheckedBig
              : SVGS.UncheckedBig,
          }}
          style={{ width: 24, height: 24, marginTop: 20 }}
        />
      </TouchableOpacity>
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
        {(item?.status === 'PARSING_FAILED' ||
          item?.status === 'TEMPLATE_NOT_AVAILABLE') &&
          !item?.isMapped && (
            <Tag
              style={theme.orderStatusTags.cancelled}
              label={'TEMPLATE NOT FOUND'}
              letterSpacing={true}
              borderless={true}
            />
          )}
        {item?.freshdeskTicketId && item?.isMapped ? (
          <Tag
            style={theme.orderStatusTags.submitted}
            label={'TICKET RESOLVED'}
            letterSpacing={true}
            borderless={true}
          />
        ) : (
          item?.status !== 'PARSING_FAILED' &&
          item?.status !== 'TEMPLATE_NOT_AVAILABLE' &&
          item?.freshdeskTicketId && (
            <Tag
              style={theme.orderStatusTags.cancelled}
              label={'TICKET CREATED'}
              letterSpacing={true}
              borderless={true}
            />
          )
        )}
        {item?.freshdeskTicketId && (
          <OrderStatusTags
            orderStatus={`TICKET ID: #${item?.freshdeskTicketId}`}
            inList={true}
          />
        )}
      </View>
    );
  };

  const isOfferMissed = false;

  return (
    <>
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
                selectedIds.includes(item.id) && {
                  borderColor: theme.filterButton.selected.borderColor,
                  borderWidth: 1,
                },
              ],
        ]}
      >
        {renderSelection()}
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
              {!isNullOrUndefined(item?.number)
                ? `PO #${item?.number}`
                : 'PO #-'}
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
                value={`${
                  item?.lines?.filter(
                    (x) => x.status === 'MAPPED' || x.status === 'ORDER_CREATED'
                  ).length ?? 0
                }/${item?.skuCount ?? 0}`}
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
            {renderArrow(
              id,
              _.isUndefined(item.lines) ||
                _.isEmpty(item.lines) ||
                !['TEMPLATE_NOT_AVAILABLE', 'PARSING_FAILED'].includes(
                  item.status
                )
            )}
          </View>
        </View>
      </View>
      <DeleteWarningModal
        open={openWarningModal}
        warningMessage={warningMessage}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={deletePOHandler}
      />
    </>
  );
};

export default CartOrderTitle;
