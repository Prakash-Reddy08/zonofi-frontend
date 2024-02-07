import React, { Children, useContext, useState } from 'react';
import {
  colors,
  CustomSvg,
  LinearGradientCard,
  OrderStatusEnum,
  ThemeContext,
  CustomPopUp,
  LoadingSpinner,
  Modal,
  Button,
  OrderStatusTags,
  SHARED_SVGS,
  getConfigValue,
  Environment,
} from '@zonofi/shared';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import DownloadButton from '../download-button/download-button';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  clearAppliedFilter,
  dispatch,
  updateSearchActive,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { Hoverable } from 'react-native-web-hover';

/* eslint-disable-next-line */
export interface OrderDetailsHeaderProps {
  value?: string;
  tagRequired?: boolean;
  goBack: () => void;
  status?: string;
  isCfaView: boolean;
  onSubmit?: () => void;
  onDownload?: () => void;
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
  fromPoDetails?: boolean;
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
  isCfaView,
  onSubmit,
  isDownloading = false,
  onDownload,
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
  fromPoDetails = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
    description: string;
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
              <Image
                source={{ uri: SVGS.AcceptTick }}
                style={{
                  height: 100,
                  width: 100,
                }}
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
        {tagRequired && status && (
          <View style={{ marginLeft: 20 }}>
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
            {isCfaView &&
              (status === OrderStatusEnum.SUBMITTED ||
                status === OrderStatusEnum.SUBMITTED_BY_CUSTOMER ||
                fromPoDetails) &&
              (isEdit ? (
                <>
                  <HoverableButton
                    child={
                      <Text
                        style={{
                          color: colors.steelBlue.color,
                          fontSize: 16,
                          ...theme.fontConfig.bold,
                        }}
                      >
                        Cancel
                      </Text>
                    }
                    id={1}
                    disabled={false}
                    onClick={() => {
                      if (!disableSaveChanges) {
                        setShowModal(true);
                        setActiveModalType('cancel');
                      } else {
                        performActions();
                      }
                    }}
                  />

                  <TouchableOpacity
                    style={{
                      backgroundColor: disableSaveChanges
                        ? theme.disabledButton.background
                        : colors.steelBlue.color,
                      ...styles.actionButton,
                    }}
                    disabled={disableSaveChanges}
                    onPress={() => {
                      setShowModal(true);
                      setActiveModalType('saveChanges');
                    }}
                  >
                    {savingChanges ? (
                      <LoadingSpinner
                        size={'small'}
                        color={colors.white.color}
                      />
                    ) : (
                      <>
                        <Text
                          style={{
                            ...theme.fontConfig.bold,
                            fontSize: 16,
                            color: false
                              ? theme.disabledButton.text
                              : colors.white.color,
                          }}
                        >
                          Save Changes
                        </Text>
                        <Icon
                          type="material"
                          name="check-circle"
                          color={
                            false
                              ? theme.disabledButton.text
                              : colors.white.color
                          }
                          size={16}
                          style={{ marginLeft: 8 }}
                        />
                      </>
                    )}
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <HoverableButton
                    child={
                      <>
                        <CustomSvg
                          svg={SVGS.CreateIcon}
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
                          Edit
                        </Text>
                      </>
                    }
                    id={0}
                    disabled={isDataEmpty}
                    onClick={() => setIsEdit && setIsEdit(true)}
                  />
                  {!fromPoDetails && (
                    <TouchableOpacity
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: colors.middleGreen.color,
                        borderRadius: 4,
                        paddingVertical: 8,
                        paddingHorizontal: 12,
                      }}
                      onPress={() => {
                        if (multiMappingAvailable) {
                          setShowModal(true);
                          setActiveModalType('acknowledge');
                        } else {
                          onSubmit && onSubmit();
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
                        Acknowledge Order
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
                </>
              ))}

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
            {!isEdit && (
              <TouchableOpacity disabled={isDownloading}>
                <DownloadButton
                  invoices={invoices}
                  onSubmit={() => onDownload && onDownload()}
                  id={0}
                />
              </TouchableOpacity>
            )}
          </>
        )}
        {isCfaView &&
        isZonoDigital &&
        (status === OrderStatusEnum.APPROVED_BY_CFA ||
          status === OrderStatusEnum.APPROVED) ? (
          <TouchableOpacity
            style={[
              {
                flexDirection: 'row',
                alignItems: 'center',
                borderRadius: 4,
                paddingVertical: 8,
                paddingHorizontal: 12,
                minWidth: 120,
                justifyContent: 'center',
                backgroundColor: !_.isUndefined(selectedIds) && selectedIds?.length > 0
                ? '#4481B4' : colors.grey.primary,
              },
            ]}
            onPress={() => {}}
            disabled={!_.isUndefined(selectedIds) && selectedIds?.length > 0}
          >
            <Text
              style={{
                ...theme.fontConfig.bold,
                fontSize: 16,
                color:
                  !_.isUndefined(selectedIds) && selectedIds?.length > 0
                    ? colors.white.color
                    : '#eee',
              }}
            >
              Confirm {`(${selectedIds?.length})`}
            </Text>
            <Icon
              type="material"
              name="check-circle"
              color={colors.white.color}
              size={16}
              style={{ marginLeft: 8 }}
            />
          </TouchableOpacity>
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

const styles = StyleSheet.create({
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
    alignItems: 'flex-end',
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
});
export default OrderDetailsHeader;
