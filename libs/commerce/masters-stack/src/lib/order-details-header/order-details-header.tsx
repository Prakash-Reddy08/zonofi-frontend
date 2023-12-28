import React, { Children, useContext, useState } from 'react';
import {
  colors,
  CustomSvg,
  LinearGradientCard,
  OrderStatusEnum,
  ThemeContext,
  CustomPopUp,
  LoadingSpinner,
} from '@zonofi/shared';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import DownloadButton from '../download-button/download-button';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';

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
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [hoverId, setHoverId] = useState(-1);

  const [highlight, setHighlight] = useState(false);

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
          backgroundColor:
            hoverId === id ? colors.steelBlue.opacity10 : 'transparent',
          borderColor:
            hoverId === id ? colors.steelBlue.opacity50 : 'transparent',
          cursor: 'pointer',
        }}
        onMouseEnter={() => setHoverId(id)}
        onMouseLeave={() => setHoverId(-1)}
        onClick={onClick}
        aria-disabled={disabled}
      >
        {child}
      </div>
    );
  };

  return (
    <LinearGradientCard cardStyle={styles.container}>
      <View style={styles.left}>
        <Icon
          type={'entypo'}
          name={'chevron-thin-left'}
          style={{ marginRight: 6 }}
          onPress={goBack}
          size={16}
        />
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          onPress={goBack}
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
            {isCfaView && (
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
                id={0}
                disabled={false}
                onClick={() => openAuditLogs && openAuditLogs(true)}
              />
            )}
            {isCfaView &&
              (status === OrderStatusEnum.SUBMITTED ||
                status === OrderStatusEnum.SUBMITTED_BY_CUSTOMER) &&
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
                    onClick={() => setIsEdit && setIsEdit(false)}
                  />

                  <TouchableOpacity
                    style={{
                      backgroundColor: colors.steelBlue.color,
                      ...styles.actionButton,
                    }}
                    disabled={false}
                    onPress={() => onSaveChanges && onSaveChanges()}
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
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: colors.middleGreen.color,
                      borderRadius: 4,
                      paddingVertical: 8,
                      paddingHorizontal: 12,
                    }}
                    onPress={onSubmit}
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
      </View>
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
});
export default OrderDetailsHeader;
