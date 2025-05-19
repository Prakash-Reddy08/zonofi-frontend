import { Button } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getActiveTourTooltipIndex,
  isOpenDrawerProps,
  updateActiveTourTooltipIndex,
  updateIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  CustomSvg,
  Hoverable,
  SHARED_SVGS,
  ThemeContext,
  useOuterClick,
} from '@zonofi/shared';
import React, { Dispatch, SetStateAction, useContext, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Text } from 'react-native-paper';

export const CreateCustomerDropdown: React.FC<{
  popup: boolean;
  setPopup: (popup: boolean) => void;
  setFormEdited: (formEdited: boolean) => void;
  setIsOpenDrawer: Dispatch<SetStateAction<isOpenDrawerProps>>;
  setSelectedAction: (action: string) => void;
  isOpenDrawer: { open: boolean; type: string };
  CustomerActions: any;
  selectedAction: any;
  goToUploadOrder: () => void;
  goToSyncCustomers: () => void;
  goToUploadCustomersHistory: () => void;
  downloadCustomerList: () => void;
  setAssignSegments: (val: boolean) => void;
  setBulkInvite: (val: boolean) => void;
  setRemoveSegments: (val: boolean) => void;
}> = ({
  popup,
  setPopup,
  setFormEdited,
  setIsOpenDrawer,
  setSelectedAction,
  isOpenDrawer,
  CustomerActions,
  selectedAction,
  goToUploadOrder,
  goToSyncCustomers,
  goToUploadCustomersHistory,
  downloadCustomerList,
  setAssignSegments,
  setBulkInvite,
  setRemoveSegments,
}) => {
  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);

  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;

  const customerPopupRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.customer-add-button-wrapper'))
      return;
    setFormEdited(true);
    setPopup(false);
  });

  useEffect(() => {
    if (popup && currentTourStepIndex === 6) {
      let waitForElement;
      let el;
      dispatch(updateIsTourActive(false));
      waitForElement = setInterval(() => {
        el = document.querySelector('.add-customer-button-text');
        if (el) {
          console.log('found element : ', el);
          dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 1));
          dispatch(updateIsTourActive(true));
          clearInterval(waitForElement);
        }
      }, 300);
    }
  }, [currentTourStepIndex, popup]);

  useEffect(() => {
    console.log('popup status : ', popup);
  }, [popup]);

  return (
    <Hoverable>
      {(hovered) => (
        <div
          className="customer-add-button-wrapper"
          ref={customerPopupRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Button
            variant="outlined"
            onClick={() => {
              setPopup(true);
              setFormEdited(false);
            }}
            startIcon={
              <img
                src={SHARED_SVGS.AddCircleIconBlue}
                width={18}
                height={18}
                alt=""
              />
            }
            endIcon={
              <img
                src={SHARED_SVGS.ArrowDownBlue}
                alt=""
                style={{
                  transition: 'transform 0.3s ease',
                  transform: popup ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
              />
            }
            sx={{
              // borderColor: '#78c4ef',
              color: '#33A7E8',
              textTransform: 'none',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              backgroundColor: hovered || popup ? '#e8f4fb' : '#e8f4fb',
              borderColor: hovered || popup ? '#78c4ef' : 'transparent',
              '&:hover': {
                backgroundColor: '#e0f2fe',
                borderColor: '#33A7E8',
              },
              flexShrink: 0,
              alignSelft: 'flex-start',
              fontSize: {
                xs: 14, // Default for extra small screens
                sm: 14, // Small screens
                md: 14, // Medium screens
                lg: 14, // Large screens (up to 1440px)
                xl: 16, // Extra large screens (1441px and above)
              },
            }}
            className="joyride-add-customer-selector"
          >
            <span>Add Customer</span>
          </Button>
          {true && (
            <div
              className="customer-add-dropdown-wrapper"
              // ref={customerPopupRef}
              style={{
                backgroundColor: theme.dropDown.background,
                borderWidth: 1,
                borderColor: colors.chineseWhite.primary,
                borderRadius: 6,
                borderStyle: 'solid',
                paddingTop: 8,
                width: '250px',
                paddingBottom: 8,
                // position: 'absolute',
                zIndex: 999999,
                right: 0,
              }}
            >
              <Hoverable>
                {(hovered) => (
                  <div
                    className="add-customer-button"
                    onClick={() => {
                      setPopup(false);
                      setIsOpenDrawer({
                        open: true,
                        type: 'new',
                      });
                      setSelectedAction(
                        selectedAction === CustomerActions.AddCustomer
                          ? ''
                          : CustomerActions.AddCustomer
                      );
                      setTimeout(() => {
                        console.log('drawer opened', isOpenDrawer.open);
                        if (isOpenDrawer.open) {
                          dispatch(
                            updateActiveTourTooltipIndex(
                              currentTourStepIndex + 1
                            )
                          );
                        }
                      }, 300);
                    }}
                    style={{
                      backgroundColor:
                        selectedAction === CustomerActions.AddCustomer ||
                        hovered
                          ? '#e8f4fb'
                          : 'transparent',
                      borderColor:
                        selectedAction === CustomerActions.AddCustomer ||
                        hovered
                          ? '#78c4ef'
                          : 'transparent',
                    }}
                  >
                    <div
                      style={{
                        ...styles.listItem,
                        padding: '10px 16px',
                      }}
                      className="customer-list-add-customer-button-text add-customer-button-text"
                    >
                      <CustomSvg
                        svg={SVGS.AddCircleBlackIcon}
                        width={18}
                        height={18}
                        colors={{
                          fill:
                            selectedAction === CustomerActions.AddCustomer ||
                            hovered
                              ? '#000'
                              : '#000',
                        }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color:
                              selectedAction === CustomerActions.AddCustomer ||
                              hovered
                                ? theme.text.primary
                                : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        {CustomerActions.AddCustomer}
                      </Text>
                    </div>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(hovered) => (
                  <div
                    onClick={() => {
                      setSelectedAction(
                        selectedAction === CustomerActions.BulkUpload
                          ? ''
                          : CustomerActions.BulkUpload
                      );
                      goToUploadOrder();
                    }}
                    style={{
                      backgroundColor:
                        selectedAction === CustomerActions.BulkUpload || hovered
                          ? '#e8f4fb'
                          : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <CustomSvg
                        svg={SVGS.BulkUploadIcon}
                        width={18}
                        height={18}
                        colors={{
                          fill:
                            selectedAction ===
                              CustomerActions.SyncFromWhatApp || hovered
                              ? '#000'
                              : '#000',
                        }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color:
                              selectedAction ===
                                CustomerActions.SyncFromWhatApp || hovered
                                ? theme.text.primary
                                : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 8,
                          },
                        ]}
                      >
                        {CustomerActions.BulkUpload}
                      </Text>
                    </View>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(hovered) => (
                  <div
                    onClick={() => {
                      goToUploadOrder();
                      setSelectedAction(
                        selectedAction === CustomerActions.SyncFromWhatApp
                          ? ''
                          : CustomerActions.SyncFromWhatApp
                      );
                      goToSyncCustomers();
                    }}
                    style={{
                      backgroundColor:
                        selectedAction === CustomerActions.SyncFromWhatApp ||
                        hovered
                          ? '#e8f4fb'
                          : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <CustomSvg
                        svg={SHARED_SVGS.WhatsAppIconComponent}
                        width={18}
                        height={18}
                        colors={{
                          fill:
                            selectedAction ===
                              CustomerActions.SyncFromWhatApp || hovered
                              ? '#000'
                              : '#000',
                        }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color:
                              selectedAction ===
                                CustomerActions.SyncFromWhatApp || hovered
                                ? theme.text.primary
                                : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 8,
                          },
                        ]}
                      >
                        {CustomerActions.SyncFromWhatApp}
                      </Text>
                    </View>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(hovered) => (
                  <div
                    onClick={() => {
                      goToUploadCustomersHistory();
                    }}
                    style={{
                      backgroundColor:
                        selectedAction === CustomerActions.DownloadCustomers ||
                        hovered
                          ? '#e8f4fb'
                          : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <CustomSvg
                        svg={SVGS.UploadHistory}
                        height={18.5}
                        width={18.5}
                        colors={{
                          fill:
                            selectedAction ===
                              CustomerActions.DownloadCustomers || hovered
                              ? '#3E3C3C'
                              : '#3E3C3C',
                        }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color:
                              selectedAction ===
                                CustomerActions.DownloadCustomers || hovered
                                ? theme.text.primary
                                : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        Bulk Upload History
                      </Text>
                    </View>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(hovered) => (
                  <div
                    onClick={() => {
                      setSelectedAction(
                        selectedAction === CustomerActions.DownloadCustomers
                          ? ''
                          : CustomerActions.DownloadCustomers
                      );
                      downloadCustomerList();
                    }}
                    style={{
                      backgroundColor:
                        selectedAction === CustomerActions.DownloadCustomers ||
                        hovered
                          ? '#e8f4fb'
                          : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <CustomSvg
                        svg={SVGS.Download}
                        height={18}
                        width={18}
                        colors={{
                          fill:
                            selectedAction ===
                              CustomerActions.DownloadCustomers || hovered
                              ? '#000'
                              : '#000',
                        }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color:
                              selectedAction ===
                                CustomerActions.DownloadCustomers || hovered
                                ? theme.text.primary
                                : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        Download Customers
                      </Text>
                    </View>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(hovered) => (
                  <div
                    onClick={() => {
                      setSelectedAction(
                        selectedAction === CustomerActions.AssignSegments
                          ? ''
                          : CustomerActions.AssignSegments
                      );
                      setAssignSegments(
                        selectedAction === CustomerActions.AssignSegments
                          ? false
                          : true
                      );
                      setBulkInvite(false);
                      setRemoveSegments(false);
                      setPopup(false);
                    }}
                    style={{
                      backgroundColor:
                        selectedAction === CustomerActions.AssignSegments ||
                        hovered
                          ? '#e8f4fb'
                          : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View>
                        {/* <SVGS.Pencil /> */}
                        {/* <img src={SVGS.EditPencilIcon} /> */}
                        <CustomSvg
                          svg={SVGS.EditPencilBlackIcon}
                          width={18}
                          height={18}
                          colors={{
                            fill:
                              selectedAction ===
                                CustomerActions.AssignSegments || hovered
                                ? '#000'
                                : '#000',
                          }}
                        />
                      </View>
                      <Text
                        style={[
                          styles.listText,
                          {
                            color:
                              selectedAction ===
                                CustomerActions.AssignSegments || hovered
                                ? theme.text.primary
                                : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 8,
                          },
                        ]}
                      >
                        Assign Segments/Routes
                      </Text>
                    </View>
                  </div>
                )}
              </Hoverable>
              <div
                style={{
                  height: '1px',
                  width: '100%',
                  marginBlock: '4px',
                  backgroundColor: 'rgb(240, 240, 240)',
                }}
              ></div>
              <Hoverable>
                {(hovered) => (
                  <div
                    onClick={() => {
                      setSelectedAction(
                        selectedAction === CustomerActions.RemoveSegments
                          ? ''
                          : CustomerActions.RemoveSegments
                      );
                      setRemoveSegments(
                        selectedAction === CustomerActions.RemoveSegments
                          ? false
                          : true
                      );
                      setBulkInvite(false);
                      setAssignSegments(false);
                      setPopup(false);
                    }}
                    style={{
                      backgroundColor:
                        selectedAction === CustomerActions.RemoveSegments ||
                        hovered
                          ? '#fcebe7'
                          : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View>
                        <Icon
                          name="minuscircleo"
                          type="antdesign"
                          size={16}
                          color="#DD360C"
                        />
                      </View>
                      <Text
                        style={[
                          styles.listText,
                          {
                            color: '#DD360C',
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 8,
                          },
                        ]}
                      >
                        Remove Segments/Routes
                      </Text>
                    </View>
                  </div>
                )}
              </Hoverable>
            </div>
          )}
        </div>
      )}
    </Hoverable>
  );
};

const styles = StyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    gap: 4,
    flexDirection: 'row',
    display: 'flex',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  addActionSubHeaderContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 135,
    borderWidth: 1.2,
    borderRadius: 4,
    borderStyle: 'solid',
  },
});
