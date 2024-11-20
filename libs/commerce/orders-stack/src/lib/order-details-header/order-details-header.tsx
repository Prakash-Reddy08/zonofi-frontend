import React, { Ref, useContext, useState } from 'react';
import {
  colors,
  CustomSvg,
  LinearGradientCard,
  ThemeContext,
  CustomPopUp,
  Modal,
  Button,
  SHARED_SVGS,
  Environment,
} from '@zonofi/shared';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  OrderStatusTags,
  DownloadButton,
  OrderTypeTag,
} from '@zonofi/commerce-common';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  Customer,
  clearAppliedFilter,
  dispatch,
  updateSearchActive,
  OrderStatusEnum,
  updateSearchKey,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { Hoverable } from 'react-native-web-hover';
import { ConfirmOrderButton } from '../confirm-order-button/confirm-order-button';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getConfigValue, getFormattedAmount } from '@zonofi/common';
import OrderDownloadButton from '../orders-list/order-download-button';

/* eslint-disable-next-line */

interface poFileDetails {
  importSource: string;
  documentDate: string;
  userType: string;
}
export interface OrderDetailsHeaderProps {
  value?: string;
  tagRequired?: boolean;
  goBack: () => void;
  status?: string;
  onSubmit?: () => void;
  onCancel?: () => void;
  onDownload?: (type: string,downloadtype:string) => void;
  onPoFileDownload?: () => void;
  isDownloading?: boolean;
  invoices?: { id: string; invoiceNumber: string }[];
  selectedIds?: number[];
  onReorder?: () => void;
  isReordering?: boolean;
  showReOrderIcon?: boolean;
  isEdit?: boolean;
  setIsEdit?: (value: boolean) => void;
  isDataEmpty?: boolean;
  onSaveChanges?: () => void;
  savingChanges?: boolean;
  openAuditLogs?: (value: boolean) => void;
  disableSaveChanges?: boolean;
  multiMappingAvailable?: boolean;
  showOrderLogs?: boolean;
  showAcknowledgeBtn?: boolean;
  showNotifyBtn?: boolean;
  enableNotifyButton?: boolean;
  onConfirmOrder?: (coNo: string) => any;
  unconfirmedLines?: boolean;
  isConfirming?: boolean;
  coPopUpRef: Ref<any>;
  poFileDetails?: poFileDetails;
  summaryResponse?: Customer;
  isDivisionCredit?: boolean;
  onNotifyBuyer?: () => any;
}

interface HoverableButtonProps {
  child: any;
  id: number;
  disabled: boolean;
  onClick: any;
}

export const OrderDetailsHeader: React.FC<OrderDetailsHeaderProps> = ({
  value,
  tagRequired,
  goBack,
  status,
  onSubmit,
  onCancel,
  isDownloading = false,
  onDownload,
  onPoFileDownload,
  invoices,
  selectedIds,
  onReorder,
  isReordering,
  showReOrderIcon = true,
  isEdit,
  setIsEdit,
  isDataEmpty = true,
  onSaveChanges,
  savingChanges,
  openAuditLogs,
  disableSaveChanges,
  multiMappingAvailable,
  showOrderLogs = true,
  showAcknowledgeBtn = false,
  showNotifyBtn,
  onConfirmOrder = () => {},
  unconfirmedLines,
  isConfirming,
  coPopUpRef,
  poFileDetails,
  summaryResponse,
  isDivisionCredit,
  onNotifyBuyer,
  enableNotifyButton,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const loggedInUserType = useGetLoggedInUserType();

  const [highlight, setHighlight] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activeModalType, setActiveModalType] = useState('');

  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;

  const renderReorderButton = (icon: any, id: number, content?: string) => {
    if (selectedIds && selectedIds.length > 0) {
      return isReordering ? (
        <View style={styles.reorderButton}>
          <ActivityIndicator color={theme?.text.primary} size={20} />
        </View>
      ) : (
        <TouchableOpacity
          style={[
            styles.button,
            highlight
              ? theme.filterButton.selected
              : theme.filterButton.unselected,
          ]}
          onPress={onReorder}
        >
          <CustomSvg
            svg={icon}
            colors={{
              fill: theme.filter.highlight,
            }}
          />
        </TouchableOpacity>
      );
    }

    return (
      <CustomPopUp
        icon={
          <View
            style={[
              styles.button,
              highlight
                ? theme.filterButton.selected
                : theme.filterButton.unselected,
            ]}
          >
            <CustomSvg
              svg={icon}
              colors={{
                fill: highlight ? theme.filter.highlight : theme.filter.text,
              }}
            />
          </View>
        }
        event={'hover'}
        arrow={true}
        color={'#9399B0'}
        onOpen={() => setHighlight(true)}
        onClose={() => setHighlight(false)}
        padding={'10px'}
        border={{
          borderRadius: 3,
        }}
        content={
          <View>
            <Text
              style={{
                color: colors.white.color,
                fontSize: 12,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              {content}
            </Text>
          </View>
        }
      />
    );
  };

  const HoverableButton = ({
    child,
    id,
    disabled,
    onClick,
  }: HoverableButtonProps) => {
    return (
      <Hoverable>
        {({ hovered }) => (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              borderRadius: 4,
              borderWidth: 1,
              paddingTop: 8,
              paddingBottom: 8,
              paddingRight: 12,
              paddingLeft: 12,
              marginRight: 10,
              backgroundColor: hovered
                ? colors.steelBlue.opacity10
                : 'transparent',
              borderColor: hovered ? colors.steelBlue.opacity50 : 'transparent',
              cursor: 'pointer',
            }}
            onClick={onClick}
            aria-disabled={disabled}
          >
            {child}
          </div>
        )}
      </Hoverable>
    );
  };

  const renderWarningModal = (content: {
    type: 'warning' | 'success';
    title: string;
    description: string | JSX.Element;
    singleBtn: boolean;
    btnLeftText: string;
    btnLeftOnClick: any;
    btnRightText: string;
    btnRightOnClick: any;
  }) => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            {content.type === 'warning' ? (
              <Image
                source={{ uri: SHARED_SVGS.WarningIcon }}
                style={{
                  height: 100,
                  width: 100,
                }}
              />
            ) : (
              <CustomSvg
                svg={SVGS.AcceptTick}
                height={100}
                width={100}
                colors={{}}
              />
            )}
          </View>
          <View style={[styles.warningModalTitleContainer]}>
            <Text
              style={[
                styles.warningModalTitle,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {content.title}
            </Text>
          </View>
          <View style={[styles.warningModalDescriptionContainer, {}]}>
            <Text
              style={[
                styles.warningModalDescription,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {content.description}
            </Text>
          </View>
        </View>
        <View style={styles.warningModalButtonContainer}>
          {content.singleBtn ? (
            <Button
              variant={'gradient'}
              text={content.btnRightText}
              onPress={content.btnRightOnClick}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={[
                {
                  fontFamily: theme.fontConfig.medium.fontFamily,
                  color: colors.white.color,
                },
                { ...styles.warningModalButton },
              ]}
              outerStyle={styles.warningModalButtonOuterStyle}
            />
          ) : (
            <>
              <TouchableOpacity
                style={[styles.warningModalReturnButton]}
                onPress={content.btnLeftOnClick}
              >
                <Text
                  style={[
                    {
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                      color: '#5281B0',
                    },
                  ]}
                >
                  {content.btnLeftText}
                </Text>
              </TouchableOpacity>
              <Button
                variant={'gradient'}
                text={content.btnRightText}
                onPress={content.btnRightOnClick}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  {
                    fontFamily: theme.fontConfig.medium.fontFamily,
                    color: colors.white.color,
                  },
                  { ...styles.warningModalButton },
                ]}
                outerStyle={styles.warningModalButtonOuterStyle}
              />
            </>
          )}
        </View>
      </View>
    );
  };

  const onGoBack = () => {
    if (isEdit && !disableSaveChanges) {
      setShowModal(true);
      setActiveModalType('cancel');
    } else {
      goBack();
    }
  };

  const performActions = () => {
    setIsEdit && setIsEdit(false);
    setShowModal(false);
    dispatch(updateSearchActive(false));
    dispatch(updateSearchKey(''));
    dispatch(clearAppliedFilter());
  };

  const getDescription = () => (
    <p
      style={{
        ...theme.fontConfig.regular,
        fontSize: 16,
      }}
    >
      Are you sure you want to proceed to acknowledge the order? <br />
      <p style={{ marginTop: 15 }}>
        <span style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>
          OutStanding Balance:
        </span>{' '}
        {getFormattedAmount(Math.abs(summaryResponse?.outStandingBalance ?? 0))}
      </p>
      <p style={{ marginTop: 15 }}>
        <span style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>
          OverDue Amount:
        </span>{' '}
        {getFormattedAmount(Math.abs(summaryResponse?.overdueAmount ?? 0))}
      </p>
    </p>
  );

  const getActiveModal = () => {
    if (activeModalType === 'saveChanges') {
      return renderWarningModal({
        type: 'warning',
        title: 'Warning',
        description:
          'You have made few changes in the order, which might effect in the total order value. Are you sure you want to save them?',
        singleBtn: false,
        btnLeftText: 'Cancel',
        btnLeftOnClick: () => setShowModal(false),
        btnRightText: 'Save',
        btnRightOnClick: () => {
          onSaveChanges && onSaveChanges();
          setShowModal(false);
          dispatch(updateSearchActive(false));
          dispatch(updateSearchKey(''));
          dispatch(clearAppliedFilter());
        },
      });
    } else if (activeModalType === 'acknowledge') {
      return renderWarningModal({
        type: 'warning',
        title: 'Multi Mapping Available',
        description:
          'One or more products contain multiple mapping. Are you sure you want to proceed to acknowledge the order?',
        singleBtn: false,
        btnLeftText: 'Cancel',
        btnLeftOnClick: () => setShowModal(false),
        btnRightText: 'Proceed',
        btnRightOnClick: () => {
          if (isDivisionCredit) {
            setShowModal(true);
            setActiveModalType('acknowledgeOrder');
          } else {
            onSubmit && onSubmit();
          }
        },
      });
    } else if (activeModalType === 'acknowledgeOrder') {
      return renderWarningModal({
        type: 'warning',
        title: 'Acknowledge',
        description: getDescription(),
        singleBtn: false,
        btnLeftText: 'Cancel',
        btnLeftOnClick: () => setShowModal(false),
        btnRightText: 'Proceed',
        btnRightOnClick: onSubmit,
      });
    } else if (activeModalType === 'cancel') {
      return renderWarningModal({
        type: 'warning',
        title: 'Warning',
        description:
          'You have made few changes in the order, Your changes will not be saved.',
        singleBtn: false,
        btnLeftText: 'Cancel',
        btnLeftOnClick: () => setShowModal(false),
        btnRightText: 'Proceed',
        btnRightOnClick: () => {
          performActions();
        },
      });
    }
    return <></>;
  };

  const getIsCancelDisabled = () => {
    if (
      status === OrderStatusEnum.CANCELLED ||
      status === OrderStatusEnum.BILLED ||
      status === OrderStatusEnum.BILLED_ ||
      status === OrderStatusEnum.DISPATCHED ||
      status === OrderStatusEnum.DELIVERED ||
      status === OrderStatusEnum.DELIVERED_
    ) {
      return true;
    } else if (loggedInUserType === 'distributor') {
      if (
        status === OrderStatusEnum.DRAFT ||
        status === OrderStatusEnum.ADDING_ITEMS ||
        status === OrderStatusEnum.SUBMITTED ||
        status === OrderStatusEnum.SUBMITTED_2 ||
        status === OrderStatusEnum.SUBMITTED_BY_CFA ||
        status === OrderStatusEnum.SUBMITTED_BY_CUSTOMER ||
        status === OrderStatusEnum.SUBMITTED_BY_SALES ||
        status === OrderStatusEnum.ORDER_SUBMITTED
      ) {
        return false;
      } else {
        return true;
      }
    } else {
      return false;
    }
  };

  return (
    <LinearGradientCard cardStyle={styles.container}>
      <View style={styles.left}>
        <Icon
          type={'entypo'}
          name={'chevron-thin-left'}
          style={{ marginRight: 6 }}
          onPress={onGoBack}
          size={16}
        />
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          onPress={onGoBack}
        >
          {value}
        </Text>
        <View style={{ marginLeft: 6 }}>
          <OrderTypeTag
            type={poFileDetails ? poFileDetails?.importSource : ''}
            category="Order"
            fileDateTime={poFileDetails && poFileDetails?.documentDate}
            downloadFile={onPoFileDownload}
            showInfo={poFileDetails?.importSource === 'upload'}
          />
        </View>

        {tagRequired && status && (
          <View style={{ marginLeft: 6 }}>
            <OrderStatusTags orderStatus={status} inList={false} />
          </View>
        )}
      </View>
      <View style={styles.right}>
        {!_.isUndefined(selectedIds) &&
        selectedIds?.length > 0 &&
        showReOrderIcon ? (
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#4481B4',
              borderRadius: 4,
              paddingVertical: 8,
              paddingHorizontal: 12,
              minWidth: 120,
              justifyContent: 'center',
            }}
            onPress={onReorder}
          >
            {isReordering ? (
              <ActivityIndicator color={colors.white.color} size={20} />
            ) : (
              <>
                <Text
                  style={{
                    ...theme.fontConfig.bold,
                    fontSize: 16,
                    color: colors.white.color,
                  }}
                >
                  Re-Order
                </Text>
                <Icon
                  type="material"
                  name="check-circle"
                  color={colors.white.color}
                  size={16}
                  style={{ marginLeft: 8 }}
                />
              </>
            )}
          </TouchableOpacity>
        ) : (
          <>
            {showOrderLogs && (
              <HoverableButton
                child={
                  <>
                    <CustomSvg
                      svg={SVGS.TimeLine}
                      colors={{ fill: theme.filter.highlight }}
                    />
                    <Text
                      style={{
                        ...theme.fontConfig.regular,
                        fontSize: 16,
                        color: theme.filter.highlight,
                        lineHeight: 21,
                        marginLeft: 8,
                      }}
                    >
                      Order Log
                    </Text>
                  </>
                }
                id={8}
                disabled={false}
                onClick={() => openAuditLogs && openAuditLogs(true)}
              />
            )}
            <TouchableOpacity
              style={[
                ...styles.cancelButton,
                { backgroundColor: getIsCancelDisabled() ? '#999' : '#FCEBE7' },
              ]}
              onPress={() => {
                onCancel && onCancel();
              }}
              disabled={getIsCancelDisabled()}
            >
              <Text
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: 16,
                  color: getIsCancelDisabled() ? '#fff' : '#de3c12',
                }}
              >
                {'Cancel Order'}
              </Text>
            </TouchableOpacity>

            {showAcknowledgeBtn && (
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: colors.middleGreen.color,
                  borderRadius: 4,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  marginRight: 8,
                }}
                onPress={() => {
                  if (multiMappingAvailable) {
                    setShowModal(true);
                    setActiveModalType('acknowledge');
                  } else {
                    if (isDivisionCredit) {
                      setShowModal(true);
                      setActiveModalType('acknowledgeOrder');
                    } else {
                      onSubmit && onSubmit();
                    }
                  }
                }}
                disabled={isDataEmpty}
              >
                <Text
                  style={{
                    ...theme.fontConfig.bold,
                    fontSize: 16,
                    color: colors.white.color,
                  }}
                >
                  {isZonoDigital ? 'Accept Order' : 'Acknowledge Order'}
                </Text>
                <Icon
                  type="material"
                  name="check-circle"
                  color={colors.white.color}
                  size={16}
                  style={{ marginLeft: 8 }}
                />
              </TouchableOpacity>
            )}

            {(loggedInUserType === 'cfa' ||
              loggedInUserType === 'principal' ||
              loggedInUserType === 'sales') &&
              poFileDetails?.userType !== 'Sales' &&
              showNotifyBtn &&
              isZonoDigital && (
                <button
                  style={{
                    backgroundColor: enableNotifyButton ? '#4481B4' : 'grey',
                    borderRadius: 4,
                    color: '#FFFFFF',
                    cursor: enableNotifyButton ? 'pointer' : 'not-allowed',
                    padding: '8px 12px',
                    marginRight: 8,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    border: 'none',
                  }}
                  onClick={onNotifyBuyer}
                  disabled={isDataEmpty || !enableNotifyButton}
                >
                  <span
                    style={{
                      ...theme.fontConfig.bold,
                      fontSize: 16,
                      color: colors.white.color,
                    }}
                  >
                    Notify Buyer
                  </span>
                  <Image
                    source={{ uri: SVGS.SendIcon }}
                    style={{
                      height: 15,
                      width: 15,
                    }}
                  />
                </button>
              )}

            {showReOrderIcon &&
              !isEdit &&
              renderReorderButton(
                SVGS.ReOrder,
                0,
                'To enable reordering, simply select an item from the below.'
              )}
            {/* {highlightButton(SVGS.OrderHistory, 1)} */}
            {isDownloading && (
              <ActivityIndicator color={theme?.text.primary} size={20} />
            )}
            <TouchableOpacity disabled={isDownloading}>
              <OrderDownloadButton
                invoices={invoices}
                onSubmit={(type: string,downloadtype:string) => onDownload && onDownload(type,downloadtype)}
                id={0}
              />
            </TouchableOpacity>
          </>
        )}
        {false &&
        (loggedInUserType === 'cfa' || loggedInUserType === 'principal') &&
        isZonoDigital &&
        (status === OrderStatusEnum.APPROVED_BY_CFA ||
          status === OrderStatusEnum.APPROVED ||
          (status === OrderStatusEnum.CONFIRMED && unconfirmedLines)) ? (
          <ConfirmOrderButton
            selectedIds={selectedIds || []}
            onConfirmOrder={onConfirmOrder}
            isConfirming={isConfirming}
            coPopUpRef={coPopUpRef}
          />
        ) : null}
      </View>
      <Modal
        open={showModal}
        onClickClose={() => setShowModal(false)}
        modalContent={getActiveModal()}
        customModalStyle={{
          width: '30%',
          padding: '2%',
          borderRadius: 15,
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </LinearGradientCard>
  );
};

const styles = EStyleSheet.create({
  container: {
    borderRadius: 4,
    marginTop: 10,
    // marginHorizontal: 10,
    height: 56,
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 12,
    flexDirection: 'row',
    maxWidth: '110vw',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    marginVertical: 10,
    marginHorizontal: 7,
    borderRadius: 6,
    borderWidth: 1,
    cursor: 'pointer',
  },
  reorderButton: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    marginVertical: 10,
    marginHorizontal: 7,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: 160,
    justifyContent: 'center',
  },
  warningModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  warningModalIconContainer: {
    marginVertical: '5%',
  },
  warningModalTitleContainer: {
    marginVertical: '3%',
  },
  warningModalTitle: {
    fontSize: 26,
  },
  warningModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  warningModalDescription: {
    fontSize: 15,
    marginBottom: '2%',
  },
  warningModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  warningModalReturnButton: {
    width: '48%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningModalButtonOuterStyle: {
    width: '48%',
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCEBE7',
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
  },
});
export default OrderDetailsHeader;
