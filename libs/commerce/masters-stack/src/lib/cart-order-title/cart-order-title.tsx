import {
  CustomPopUp,
  CustomSvg,
  ErrorVariants,
  Strings,
  ThemeContext,
  colors,
  Tag,
  DetailsItem,
  OrderStatusEnum,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  PoFile,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  useAppSelector,
  useDeletePoFileMutation,
} from '@zonofi/seller-rtk-store';
import DeleteWarningModal from '../delete-warning-modal/delete-warning-modal';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import './cart-order-title.css';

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

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [deletePOAPI, responseDeletePO] = useDeletePoFileMutation();

  const deleteRef = useRef();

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

  const getCustomerId = () => {
    let customerId = null;
    if (selectedPrincipal.isCfa && selectedCustomer?.id) {
      customerId = selectedCustomer.id;
    } else if (!selectedPrincipal.isCfa) {
      customerId = selectedPrincipal.inviteId;
    }

    return customerId;
  };

  const renderArrow = (id: number, disabled: boolean) => {
    if (disabled) {
      return (
        <CustomSvg
          svg={SVGS.DownArrow}
          colors={{
            fill: colors.grey.color,
            stroke: colors.grey.color,
          }}
        />
      );
    }
    if (expandedId.includes(id)) {
      return (
        <img
          src={SVGS.DownArrow}
          style={{ transform: 'rotate(180deg)' }}
          alt=""
        />
      );
    }
    return <img src={SVGS.DownArrow} alt="" />;
  };

  const deletePOHandler = () => {
    if (isNullOrUndefined(item.id) || _.isEmpty(item.id)) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'PO Id. should not be Null or Empty',
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
      setOpenWarningModal(false);
    } else {
      const customerId = getCustomerId();
      if (item && !_.isNull(customerId)) {
        deletePOAPI({
          workspaceId: selectedPrincipal.sellerId,
          poFileId: item.id,
          customerId: customerId,
          poFileImportSource: item.importSource,
        });
      }
    }
  };

  useEffect(() => {
    setOpenWarningModal(false);
    if (responseDeletePO.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(responseDeletePO?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }

    if (responseDeletePO.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: responseDeletePO.data.message,
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
    }
  }, [responseDeletePO]);

  const deletePopup = () => {
    return (
      <CustomPopUp
        popupRef={deleteRef}
        icon={
          <CustomSvg
            svg={SVGS.ThreeDotsHorizontal}
            colors={{
              fill: openOptions
                ? theme.filterButton.selected.borderColor
                : theme.filter.text,
            }}
          />
        }
        iconStyles={
          openOptions
            ? {
                borderRadius: 4,
                padding: 5,
                width: 36,
                borderWidth: 1,
                ...theme.filterButton.selected,
              }
            : {
                borderRadius: 4,
                padding: 5,
                width: 36,
              }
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
            disabled={
              item?.freshdeskTicketId !== '' && item?.freshdeskTicketId !== null
                ? true
                : false
            }
          >
            <CustomSvg
              svg={SVGS.DeleteIcon}
              colors={{
                fill:
                  item?.freshdeskTicketId !== '' &&
                  item?.freshdeskTicketId !== null
                    ? theme.disabledButton.text
                    : theme.text.primary,
              }}
            />
            <Text
              style={[
                {
                  color:
                    item?.freshdeskTicketId !== '' &&
                    item?.freshdeskTicketId !== null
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
        disabled={item?.mappedLineCount === 0}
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
    const isTemplateNotFound = (item: PoFile) =>
      item?.status === OrderStatusEnum.PARSING_FAILED ||
      item?.status === OrderStatusEnum.TEMPLATE_NOT_AVAILABLE;

    const isTicketCreatedManually = (item: PoFile) =>
      item?.status === OrderStatusEnum.MAPPING_FAILED &&
      item?.freshdeskTicketId !== '' &&
      item?.freshdeskTicketId !== null;

    const isTicketResolved = (item: PoFile) =>
      item?.status !== OrderStatusEnum.MAPPING_FAILED &&
      item?.status !== OrderStatusEnum.PARSING_FAILED &&
      item?.status !== OrderStatusEnum.TEMPLATE_NOT_AVAILABLE &&
      item?.freshdeskTicketId !== '' &&
      item?.freshdeskTicketId !== null;

    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginLeft: cartType === 'mini' ? -4 : 0,
        }}
      >
        {isTemplateNotFound(item) ? (
          <Tag
            style={theme.orderStatusTags.cancelled}
            label={'TEMPLATE NOT FOUND'}
            letterSpacing={true}
            borderless={true}
            fontSize={cartType === 'mini' ? 10 : 12}
          />
        ) : null}
        {isTicketCreatedManually(item) ? (
          <Tag
            style={theme.orderStatusTags.cancelled}
            label={'TICKET CREATED'}
            letterSpacing={true}
            borderless={true}
            fontSize={cartType === 'mini' ? 10 : 12}
          />
        ) : null}
        {isTicketResolved(item) ? (
          <Tag
            style={theme.orderStatusTags.submitted}
            label={'TICKET RESOLVED'}
            letterSpacing={true}
            borderless={true}
            fontSize={cartType === 'mini' ? 10 : 12}
          />
        ) : null}

        {item?.freshdeskTicketId !== '' && item?.freshdeskTicketId !== null ? (
          <OrderStatusTags
            orderStatus={`TICKET ID: #${item?.freshdeskTicketId}`}
            inList={true}
            fontSize={cartType === 'mini' ? 10 : 12}
          />
        ) : null}
      </View>
    );
  };

  const isOfferMissed = false;

  const mappedLinesCount = useMemo(
    () =>
      item?.lines?.length
        ? item?.lines?.filter(
            (x) =>
              x.status === OrderStatusEnum.MAPPED ||
              x.status === OrderStatusEnum.ORDER_CREATED
          ).length
        : item?.mappedLineCount ?? 0,
    [item]
  );

  const totalWithTax = useMemo(() => {
    if (item?.lines && item?.lines?.length !== 0) {
      let amount: number = 0;
      item?.lines?.forEach((x) => {
        amount = amount + Number(x?.proratedLinePriceWithTax);
      });
      return amount;
    }
    return item?.totalWithTax;
  }, [item]);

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
              ],
          selectedIds.includes(item.id) && {
            borderColor: theme.filterButton.selected.borderColor,
          },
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
          <View style={{ flex: 1 }}>
            <Text
              style={[
                { color: theme.text.primary, ...theme.fontConfig.bold },
                cartType === 'mini' ? { lineHeight: 21 } : { lineHeight: 27 },
              ]}
              nativeID={
                cartType === 'mini'
                  ? 'cart-order-title-heading-mini-text'
                  : 'cart-order-title-heading-extended-text'
              }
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
                  { lineHeight: 20 },
                ]}
                nativeID="cart-order-title-date-text"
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
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              flex: 1,
              justifyContent: 'flex-end',
            }}
          >
            <View
              style={{
                minWidth: cartType === 'mini' ? 80 : 111,
              }}
            >
              <DetailsItem
                heading="Mapped Products"
                value={`${mappedLinesCount}/${item?.skuCount ?? 0}`}
                textColor={colors.steelBlue.color}
                headingFont={font}
                valueTextId={
                  cartType === 'mini'
                    ? 'cart-order-title-info-mini-text'
                    : 'cart-order-title-info-extended-text'
                }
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
                  totalWithTax
                    ? Strings.AMOUNT_RUPPES.replace(
                        'X',
                        totalWithTax?.toLocaleString()
                      )
                    : '-'
                }
                headingFont={font}
                valueTextId={
                  cartType === 'mini'
                    ? 'cart-order-title-info-mini-text'
                    : 'cart-order-title-info-extended-text'
                }
              />
            </View>
            <View
              style={{
                marginHorizontal: 10,
              }}
            >
              {deletePopup()}
            </View>
            <View>
              {renderArrow(
                id,
                [
                  ...OrderStatusEnum.TEMPLATE_NOT_AVAILABLE,
                  ...OrderStatusEnum.PARSING_FAILED,
                ].includes(item.status)
              )}
            </View>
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
