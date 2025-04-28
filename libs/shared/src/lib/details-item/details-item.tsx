import { View, Text, StyleSheet } from 'react-native';
import React, { useContext, useEffect, useRef, useState } from 'react';
import _ from 'lodash';
import { Font } from '../types';
import { ThemeContext } from '../contexts/ThemeContext';
import { Divider } from 'react-native-paper';
import { colors } from '../colors/colors';
import { TogglePopUp } from '../toggle-pop-up/toggle-pop-up';
import { OrderLevelDiscount2 } from './order-level-discount-2';
import { SHARED_SVGS } from '../assets';
import {
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useUpdatePoFileMutation,
} from '@zonofi/seller-rtk-store';
import { useLocation, useSearchParams } from 'react-router-dom';
import { CircularProgress } from '@mui/material';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';

type DiscountType = 'percent' | 'direct';
interface HandleDiscountPayload {
  discount: number;
  discountType: DiscountType;
}

interface OrderLevelDiscountData {
  handleApplyDiscount: (payload: HandleDiscountPayload) => void;
  enableDiscount: () => boolean;
  orderValue: number;
}
/* eslint-disable-next-line */
export interface DetailsItemProps {
  heading?: string;
  value?: string | number | JSX.Element;
  list?: JSX.Element;
  headingFont?: Font;
  valueFont?: Font;
  textColor?: string;
  headingFontSize?: number;
  valueFontSize?: number;
  padding?: boolean;
  headingColor?: string;
  underline?: boolean;
  horizontalLine?: boolean;
  valueTextId?: string;
  fullAmount?: string;
  marginVertical?: number;
  orderLevelDiscountData?: OrderLevelDiscountData;
  showPOEdit?: boolean;
  poFileId?: string;
  updatePOFileAPI?: any;
  updatePOFileAPIResponse?: any;
  ellipsisEnabled?: boolean;
}

const truncateText = (text: string, maxLength: number, ellipsisEnabled: boolean) => {
  if (ellipsisEnabled && text.length > maxLength) {
    return text.substring(0, maxLength) + '...';
  }
  return text;
};

export const DetailsItem: React.FC<DetailsItemProps> = ({
  heading,
  value,
  list,
  headingFont,
  valueFont,
  textColor,
  headingFontSize,
  valueFontSize,
  padding,
  headingColor,
  underline = false,
  horizontalLine = false,
  marginVertical,
  valueTextId,
  fullAmount,
  orderLevelDiscountData,
  showPOEdit,
  poFileId,
  updatePOFileAPI,
  updatePOFileAPIResponse,
  ellipsisEnabled = false,
}) => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const customerId =
    searchParams.get('customerId') || location?.state?.customerId;
  const currentTheme = useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { theme } = currentTheme;

  const [discountPopupOpen, setDiscountPopupOpen] = useState(false);
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );
  const [showEditPoNumber, setShowEditPoNumber] = useState(false);
  const [newPoNumber, setNewPoNumber] = useState('');
  const poFilePopupRef = useRef<PopupActions>(null);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log('click is happening', anchorEl);
    setAnchorEl(event.currentTarget);
    setDiscountPopupOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setDiscountPopupOpen(false);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  // const isUserAllowedToEditDiscount = useGetIsUserPermitted([
  //   'order_write',
  //   'sales_order_write',
  // ]);
  const handleUpdatePONumber = (newPoNumber: string) => {
    updatePOFileAPI?.({
      body: {
        poNumber: newPoNumber,
        customerId: customerId || '',
        workpsaceId: workspaceId || selectedPrincipal?.sellerId,
        poFileId: poFileId,
      },
      inviteId: selectedPrincipal.sellerId,
      fetchPoDetails: false,
    });
  };
  useEffect(() => {
    if (updatePOFileAPIResponse?.isSuccess) {
      poFilePopupRef.current?.close();
    }
  }, [updatePOFileAPIResponse]);
  useEffect(() => {
    if (
      typeof value === 'string' &&
      value !== '-' &&
      heading?.includes('PO Number')
    ) {
      setNewPoNumber(value);
    }
  }, [heading, value]);
  return (
    <>
      <View
        style={[
          styles.container,
          {
            marginVertical: marginVertical ?? (padding ? 8 : 8),
            flex: 1,
          },
        ]}
      >
        {heading && (
          <Text
            style={[
              headingFont ?? theme.fontConfig.regular,
              {
                color: '#8C8C8C',
                paddingBottom: padding ? 0 : 4,
                fontSize: headingFontSize ?? 12,
              },
            ]}
          >
            {truncateText(heading, 15, ellipsisEnabled)}
          </Text>
        )}
        {!_.isNull(value) || !_.isUndefined(value) ? (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              zIndex: 'auto' as any,
            }}
          >
            <Text
              style={[
                valueFont ?? theme.fontConfig.regular,
                {
                  color: textColor ?? theme.text.primary,
                  fontSize: valueFontSize ?? 14,
                  textDecorationLine: underline ? 'underline' : 'none',
                },
              ]}
              nativeID={valueTextId}
              title={ellipsisEnabled && typeof value === 'string' && value.length > 15 ? value : undefined}
            >
              {typeof value === 'string' ? truncateText(value, 15, ellipsisEnabled) : value}
              {heading?.includes('PO Number') && showPOEdit && (
                // <div
                //   style={{
                //     position: 'relative',
                //   }}
                // >
                //   <img
                //     onClick={() => {
                //       setShowEditPoNumber((prev) => !prev);
                //     }}
                //     src={SHARED_SVGS.EditPencilIcon}
                //     alt=""
                //   />
                // </div>
                <Popup
                  trigger={
                    <img
                      onClick={() => {
                        setShowEditPoNumber((prev) => !prev);
                      }}
                      src={SHARED_SVGS.EditPencilIcon}
                      alt=""
                      style={{ cursor: 'pointer' }}
                    />
                  }
                  position={['bottom right']}
                  on={['click']}
                  closeOnDocumentClick
                  open={showEditPoNumber}
                  ref={poFilePopupRef}
                >
                  <div
                    style={{
                      position: 'absolute',
                      display: 'flex',
                      gap: 10,
                      bottom: 0,
                      left: '25px',
                      backgroundColor: 'rgb(9, 30, 66)',
                      borderRadius: '4px',
                      zIndex: 1,
                      padding: '16px',
                    }}
                  >
                    <input
                      type="text"
                      style={{
                        border: '1px solid #000',
                        padding: 5,
                        borderRadius: 5,
                      }}
                      value={newPoNumber}
                      onChange={(e) => setNewPoNumber(e.target.value)}
                      placeholder="Enter new PO number"
                    />
                    <button
                      style={{
                        color: '#ffff',
                        backgroundColor: 'rgba(50, 167, 232, 1)',
                        ...theme.fontConfig.semiBold,
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: 10,
                        minWidth: '37px',
                      }}
                      className="primary-font-regular"
                      onClick={() => {
                        handleUpdatePONumber(newPoNumber);
                      }}
                    >
                      {updatePOFileAPIResponse.isLoading ? (
                        <CircularProgress size={'sm'} color="secondary" />
                      ) : (
                        'Save'
                      )}
                    </button>
                    <button
                      style={{
                        color: '#ffff',
                        backgroundColor: 'rgb(222, 60, 18)',
                        ...theme.fontConfig.semiBold,
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: 10,
                        minWidth: '37px',
                      }}
                      className="primary-font-regular"
                      onClick={() => {
                        handleUpdatePONumber('');
                      }}
                    >
                      {updatePOFileAPIResponse.isLoading ? (
                        <CircularProgress size={'sm'} color="secondary" />
                      ) : (
                        'Remove'
                      )}
                    </button>
                  </div>
                </Popup>
              )}
            </Text>
            {heading?.includes('Scheme') &&
              orderLevelDiscountData?.enableDiscount() &&
              true && (
                <button
                  style={{
                    color: '#0067FF',
                    ...theme.fontConfig.semiBold,

                    fontSize: 10,
                  }}
                  onClick={(e) => {
                    handleClick(e);
                    setDiscountPopupOpen(true);
                  }}
                >
                  + Add discount
                </button>
              )}
            {discountPopupOpen && (
              <OrderLevelDiscount2
                openDiscountPopup={discountPopupOpen}
                handleClose={handleClose}
                handleApplyDiscount={(payload) => {
                  setDiscountPopupOpen(false);
                  orderLevelDiscountData?.handleApplyDiscount(payload);
                }}
                anchorEl={anchorEl}
                id={id}
                orderValue={orderLevelDiscountData?.orderValue}
              />
            )}
            <TogglePopUp heading={heading} value={fullAmount} />
          </View>
        ) : null}
        {list && <View>{list}</View>}
      </View>
      {horizontalLine && (
        <Divider
          style={{
            backgroundColor: '#DFE0E0',
            height: 48,
            width: 1,
            marginHorizontal: 4,
            marginLeft: '34%',
          }}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    marginHorizontal: 10,
    marginLeft: 0,
  },
});
export default DetailsItem;
