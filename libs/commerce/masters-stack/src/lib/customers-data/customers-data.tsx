import React, { useContext, useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  Modal,
  TextInput,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { GroupOperations } from '../GroupOperations';
import {
  ThemeContext,
  Avatar,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  colors,
  CustomSvg,
  AvatarNameStatus,
  Button,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import {
  CustomerData,
  useInviteViaEmailMutation,
  useInActiveCustomerMutation,
  dispatch,
  updateSelectedCustomerDetails,
  openCartModal,
  useAppSelector,
  getNavigateFunctions,
  useLazyGetShareInviteQuery,
  updateSearchKey,
  updateSearchActive,
} from '@zonofi/seller-rtk-store';
import { CustomFooter, EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import { Modal as RNModal } from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { Image } from 'react-native';
import { useReactTableCell } from '@zonofi/seller-utilities';
interface SortBy {
  sortBy: string;
  sortDirection: string;
}

interface Row {
  original: CustomerData;
}

interface CustomerListProps {
  customersList?: CustomerData[];
  buildData: (data?: SortBy) => Promise<void>;
  pageNo: number;
  navigate: (path?: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  showPlaceOrderColumn?: boolean;
  isCfaOrdersToManualOrderFlow?: boolean;
  isLedgerFlow?: boolean;
  setIsCustomerDetailsDrawerOpen?: (value: boolean) => void;
  setSelectedId?: (value: string) => void;
  isCfaReturnsToManualOrUploadReturnFlow?: boolean;
  setOpenSelectionModal?: (value: boolean) => void;
  setCreateReturnType?: (value: string) => void;
}

export const CustomersData: React.FC<CustomerListProps> = ({
  customersList,
  buildData,
  pageNo,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  isCfaOrdersToManualOrderFlow,
  isLedgerFlow,
  setIsCustomerDetailsDrawerOpen,
  setSelectedId,
  isCfaReturnsToManualOrUploadReturnFlow,
  setOpenSelectionModal,
  setCreateReturnType,
}) => {
  const [inviteViaEmail, inviteResponse] = useInviteViaEmailMutation();

  const [shareInvite, shareInviteResponse] = useLazyGetShareInviteQuery();
  const [inviteSuccessModal, setInviteSuccessModal] = useState(false);
  const [data, setData] = useState<CustomerData>();
  const [editGroupModal, setEditGroupModal] = useState(false);
  const [openShareLinkModal, setOpenShareLinkModal] = useState(false);
  const [selectedRows, setSelectedRows] = useState<CustomerData[]>([]);
  const [fetchCustomerStatus, customerStatusRes] =
    useInActiveCustomerMutation();
  React.useEffect(() => {
    if (inviteResponse?.data?.success) {
      setInviteSuccessModal(true);
      setTimeout(() => {
        buildData();
      }, 2500);
    }
  }, [inviteResponse?.data]);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigateTo = useNavigate();
  const location = useLocation();
  const showPopupUser = (item: CustomerData) => {
    const id = item?.id;
    const invitedUser = item?.id;
    if (!id || !invitedUser) {
      return null;
    }

    const profilePic = item.profilePic || '';
    const mobile = item.mobile
      ? `+91 ${item?.mobile?.slice(3)}`
      : `+91 ${item?.phone?.slice(3)}`;
    const name = `${item.companyName || ''}`;

    return (
      <View
        key={id}
        style={{
          marginTop: 10,
          marginLeft: '28%',
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View style={{ marginRight: 9 }}>
          <Avatar title={name} profileUrl={profilePic} cfa={true} size={32} />
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'column',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              marginTop: 1,
            }}
          >
            <View
              style={{
                alignItems: 'flex-start',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                }}
              >
                <Text
                  style={{
                    marginLeft: 2,
                    fontSize: 14,
                    color: theme.text.primary,
                  }}
                >
                  {name}
                </Text>
                {/* {!!userType && (
                  <Text style={styles.userType}> {userType} </Text>
                )} */}
              </View>
              <Text
                style={{
                  fontSize: 14,
                  marginTop: 1,
                  color: theme.text.primary,
                }}
              >
                {mobile}{' '}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  React.useEffect(() => {
    if (customerStatusRes?.data?.success) {
      buildData();
    }
  }, [customerStatusRes]);

  const renderAddTeamModal = () => {
    return (
      <Modal
        visible={editGroupModal}
        onDismiss={() => setEditGroupModal(false)}
        animationType="fade"
        transparent={true}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
          }}
        />
        <View
          style={{
            width: 586,
            height: 669,
            margin: 'auto',
            borderRadius: 22,
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: theme.enableEdit
              ? theme.drawer.background
              : theme.primary,
          }}
        >
          <TouchableOpacity
            onPress={() => setEditGroupModal(false)}
            style={{ alignSelf: 'flex-end', marginTop: 12, marginRight: 12 }}
          >
            <Icon
              type="antdesign"
              name="close"
              color={theme.text.primary}
              size={20}
            />
          </TouchableOpacity>

          <View style={{ flex: 1, width: '100%', paddingHorizontal: 25 }}>
            <GroupOperations
              data={data}
              showPopupUser={showPopupUser}
              customerPage={true}
              setShowModal={setEditGroupModal}
              pageNo={pageNo}
              build={buildData}
            />
          </View>
        </View>
      </Modal>
    );
  };

  const renderModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={inviteSuccessModal}
        onRequestClose={() => {
          setInviteSuccessModal(false);
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
          }}
        />
        <View
          style={{
            width: 586,
            height: 669,
            margin: 'auto',
            borderRadius: 22,
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: theme.enableEdit
              ? theme.drawer.background
              : theme.primary,
          }}
        >
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '90px',
            }}
          >
            <View
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10,
                backgroundColor: '',
              }}
            >
              <Icon
                type="feather"
                name="check"
                size={80}
                style={{
                  color: theme.text.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            </View>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '500',
                color: theme.text.primary,
                lineHeight: 30,
              }}
            >
              {'Invite sent successfully!'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setInviteSuccessModal(false);
            }}
          >
            <LinearGradient
              colors={['#4481B4', '#22415A']}
              style={{
                width: 350,
                height: 56,
                borderRadius: 6,
                marginHorizontal: 15,
                marginVertical: 25,
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  color: '#fff',
                  textAlign: 'center',
                }}
              >
                Dismiss
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  };

  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const getRowCellDataMap = (customersList: CustomerData[]) => {
    return customersList.map((item: CustomerData) => {
      return {
        customerSelection: {
          title: (
            <AvatarNameStatus
              companyName={item.companyName}
              profilePic={item.profilePic}
              status={item.status}
              onClick={() => {
                setSelectedId && setSelectedId(item?.id);
                setIsCustomerDetailsDrawerOpen &&
                  setIsCustomerDetailsDrawerOpen(true);
              }}
              textOverflowLimit={40}
            />
          ),
          image: (
            <TouchableOpacity
              onPress={() => {
                if (item?.status === 'N') {
                  if (selectedRows?.includes(item)) {
                    setSelectedRows(
                      selectedRows?.filter((x) => x?.id !== item?.id)
                    );
                  } else {
                    setSelectedRows([...selectedRows, item]);
                  }
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
              disabled={item?.status !== 'N'}
            >
              <Image
                source={{
                  uri: selectedRows?.includes(item)
                    ? SVGS.Checked
                    : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </TouchableOpacity>
          ),
        },
        customerName: {
          companyName: item.companyName,
          profilePic: item.profilePic,
          status: item.status,
          onClick: () => {
            setSelectedId && setSelectedId(item?.id);
            setIsCustomerDetailsDrawerOpen &&
              setIsCustomerDetailsDrawerOpen(true);
          },
          textOverflowLimit: 40,
        },
        status: {
          isActive: item.isActive,
        },
        customerCode: item?.distributorCode,
        mobileNumber: item?.phone,
        numberOfDivisions: item?.divisionCount,
        dlNumber: item.dlNumber,
        gstNumber: item.gstin,
        customerGroups: item.customerGroups,
        inCart: {
          title:
            // <Text
            //   style={{
            //     ...theme.fontConfig.bold,
            //     color: item?.orderCount?.AddingItems
            //       ? colors.steelBlue.color
            //       : colors.philippineGrey.color,
            //     marginLeft: 5,
            //     fontSize: 16,
            //     marginBottom: 5,
            //   }}
            // >
            //   {item?.orderCount?.AddingItems || 0}
            // </Text>
            '',
          image: (
            <Icon
              type="antdesign"
              name="shoppingcart"
              size={18}
              onPress={() => {
                // Number(item?.orderCount?.AddingItems) > 0 && [
                dispatch(updateSearchKey(''));
                dispatch(
                  updateSelectedCustomerDetails({
                    id: item.id,
                    name: item.name ?? '',
                  })
                );
                dispatch(openCartModal());
                // ];
              }}
              style={{
                ...theme.fontConfig.bold,
                color: colors.steelBlue.color,
                // color: item?.orderCount?.AddingItems
                //   ? colors.steelBlue.color
                //   : colors.philippineGrey.color,
                marginLeft: 2,
              }}
            />
          ),
          isHyperLink: true,
          navigate: () => {},
        },
        action: {
          rowData: item,
          fetchCustomerStatus: fetchCustomerStatus,
          inviteViaEmail: inviteViaEmail,
          setEditGroupModal: (val: any) => setEditGroupModal(val),
          setData: (val: any) => setData(val),
          shareLinkHandler: () => {
            shareInvite({
              customerId: item?.id ?? '',
              params: {
                includeInviteDetails: true,
              },
            });
            setOpenShareLinkModal(true);
          },
        },
        cfaAction: [
          {
            icon: (
              <CustomSvg
                svg={SVGS.SearchLarge}
                colors={{ fill: theme.text.primary }}
              />
            ),
            text: 'Search and Add Products',
            action: () => {
              dispatch(
                updateSelectedCustomerDetails({
                  id: item.id,
                  name: item.name ?? '',
                })
              );
              navigateFunctions.navigateToCustomersManualOrder();
            },
          },
          {
            icon: (
              <CustomSvg
                svg={SVGS.UploadIcon}
                colors={{ fill: theme.text.primary }}
              />
            ),
            text: 'Upload File',
            action: () => {
              dispatch(
                updateSelectedCustomerDetails({
                  id: item.id,
                  name: item.name ?? '',
                })
              );
              navigateFunctions.navigateToCustomersUploadOrder();
            },
          },
          {
            icon: (
              <CustomSvg
                svg={SVGS.SearchLarge}
                colors={{ fill: theme.text.primary }}
              />
            ),
            text: 'Manual Return',
            action: () => {
              dispatch(
                updateSelectedCustomerDetails({
                  id: item.id,
                  name: item.name ?? '',
                })
              );
              setCreateReturnType && setCreateReturnType('manual');
              setOpenSelectionModal && setOpenSelectionModal(true);
            },
          },
          {
            icon: (
              <CustomSvg
                svg={SVGS.UploadIcon}
                colors={{ fill: theme.text.primary }}
              />
            ),
            text: 'Upload Return',
            action: () => {
              dispatch(
                updateSelectedCustomerDetails({
                  id: item.id,
                  name: item.name ?? '',
                })
              );
              setCreateReturnType && setCreateReturnType('upload');
              setOpenSelectionModal && setOpenSelectionModal(true);
            },
          },
        ],
        placeOrder: {
          title: isLedgerFlow
            ? 'Go to Ledger'
            : isCfaReturnsToManualOrUploadReturnFlow
            ? 'Place Return'
            : 'Place Order',
          image: (
            <Icon
              type="font-awesome5"
              name="arrow-circle-right"
              size={14}
              style={[{ color: colors.steelBlue.color, marginLeft: 6 }]}
            />
          ),
          isHyperLink: true,
          navigate: () => {
            dispatch(updateSearchKey(''));
            dispatch(updateSearchActive(false));
            dispatch(
              updateSelectedCustomerDetails({
                id: item.id,
                name: item.name ?? '',
              })
            );
            if (isLedgerFlow) {
              navigateTo(`${location.pathname}/${item.id}`);
              return;
            }
            if (isCfaReturnsToManualOrUploadReturnFlow) {
              setOpenSelectionModal && setOpenSelectionModal(true);
            } else if (isCfaOrdersToManualOrderFlow) {
              navigateFunctions.navigateToCustomersManualOrder();
            } else {
              navigateFunctions.navigateToCustomersUploadOrder();
            }
          },
        },
      };
    });
  };

  const copyToClipboard = (data: string) => {
    Clipboard.setString(data);
  };

  const inviteLinkMobile = React.useMemo(() => data?.phone ?? '', [data]);
  const inviteLinkEmail = React.useMemo(() => data?.email ?? '', [data]);

  const shareInviteUrllink = React.useMemo(() => {
    const protocol =
      window.location.hostname === 'localhost' ? 'http' : 'https';
    return `${protocol}://${window.location.host}/onboarding?token=${
      shareInviteResponse?.data?.inviteDetails?.token ?? ''
    }`;
  }, [shareInviteResponse]);

  const shareLinkedInputStyle = {
    ...theme.fontConfig.regular,
    fontSize: 16,
    color: colors.eerieBlack.teritiary,
  };

  const shareLinkContent = () => {
    return (
      <View style={styles.shareLinkContainer}>
        <Text
          numberOfLines={1}
          style={{
            ...theme.fontConfig.bold,
            fontSize: 16,
            color: colors.eerieBlack.teritiary,
          }}
        >
          Share invite with a link
        </Text>
        <Text
          numberOfLines={1}
          style={{
            ...theme.fontConfig.regular,
            fontSize: 12,
            color: colors.gray.primary,
            marginBottom: 10,
          }}
        >
          Copy and share the below link with the customer
        </Text>

        {shareInviteResponse.isFetching || shareInviteResponse.isLoading ? (
          <ActivityIndicator size="large" color={colors.steelBlue.color} />
        ) : shareInviteResponse.isError ? (
          <EmptyView
            header={'Error!'}
            headerStyle={{ color: 'red', textAlign: 'center' }}
            icon={<Icon type="material" name="error" color="red" size={50} />}
          />
        ) : (
          <>
            <View
              style={[
                styles.inputContainer,
                {
                  backgroundColor: colors.steelBlue.opacity10,
                  borderColor: '#29346200',
                  borderWidth: 1,
                  borderRadius: 8,
                },
              ]}
            >
              <TextInput
                style={[styles.linkInput, shareLinkedInputStyle]}
                value={shareInviteUrllink}
                editable={false}
              />
              <TouchableOpacity
                onPress={() => copyToClipboard(shareInviteUrllink)}
                style={{
                  padding: 10,
                  backgroundColor: colors.steelBlue.opacity20,
                  borderBottomEndRadius: 8,
                  borderTopEndRadius: 8,
                }}
              >
                <Image
                  source={{ uri: Z_SVGS.CopyLinkBlue }}
                  style={{
                    width: 16,
                    height: 20,
                  }}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
            <Text
              style={[
                styles.subHeader,
                { ...theme.fontConfig.bold, fontSize: 12 },
              ]}
            >
              Mobile Number (Login Id)
            </Text>
            <View style={styles.inputContainer}>
              <Text style={[styles.dataInput, shareLinkedInputStyle]}>
                {inviteLinkMobile}
              </Text>
              <TouchableOpacity
                onPress={() => copyToClipboard(inviteLinkMobile)}
              >
                <Image
                  resizeMode="contain"
                  source={{ uri: Z_SVGS.CopyLinkGray }}
                  style={{ width: 12, height: 16 }}
                />
              </TouchableOpacity>
            </View>
            <Text
              style={[
                styles.subHeader,
                { ...theme.fontConfig.bold, fontSize: 12 },
              ]}
            >
              Email Address (Login Id)
            </Text>
            <View style={styles.inputContainer}>
              <Text style={[styles.dataInput, shareLinkedInputStyle]}>
                {inviteLinkEmail}
              </Text>
              <TouchableOpacity
                onPress={() => copyToClipboard(inviteLinkEmail)}
              >
                <Image
                  resizeMode="contain"
                  source={{ uri: Z_SVGS.CopyLinkGray }}
                  style={{ width: 12, height: 16 }}
                />
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    );
  };

  const checkboxData = {
    checkboxIcon:
      selectedRows?.length === customersList?.length
        ? SVGS.Checked
        : selectedRows?.length > 0
        ? SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if (selectedRows?.length > 0) {
        setSelectedRows([]);
      } else {
        setSelectedRows(customersList?.filter((x) => x?.status === 'N') || []);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    () => {},
    checkboxData
  );

  useEffect(() => {
    setSelectedRows([]);
  }, [customersList]);

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(customersList ?? []) ?? []}
        wrapperClassName="fixActionColumn"
      />
      {inviteSuccessModal && renderModal()}
      {editGroupModal && renderAddTeamModal()}
      <RNModal
        open={openShareLinkModal}
        onClickClose={() => setOpenShareLinkModal(false)}
        modalContent={shareLinkContent()}
      />
      {selectedRows?.length && (
        <CustomFooter
          left={
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.bold.fontFamily,
              }}
            >{`${selectedRows.length} Customers Selected`}</Text>
          }
          right={
            <View
              style={{
                flexDirection: 'row',
              }}
            >
              <Button
                variant={'gradient'}
                text={'Invite with Email'}
                onPress={() => {
                  inviteViaEmail({
                    inviteId: '',
                    senderWorkspaceId: '',
                    reInviteType: 'EMAIL',
                  });
                }}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  styles.buttonText,
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  },
                ]}
                style={[
                  styles.button,
                  {
                    marginRight: 10,
                  },
                ]}
                icon={
                  <Icon
                    type={'font-awesome'}
                    name={'arrow-circle-right'}
                    color={'white'}
                    size={16}
                    style={{ marginLeft: 8, marginTop: 3 }}
                  />
                }
                isLoading={false}
                disabled={inviteResponse?.isLoading}
              />
              <Button
                variant={'gradient'}
                text={'Invite with SMS'}
                onPress={() => {
                  inviteViaEmail({
                    inviteId: '',
                    senderWorkspaceId: '',
                    reInviteType: 'SMS',
                  });
                }}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  styles.buttonText,
                  { fontFamily: theme.fontConfig.semiBold.fontFamily },
                ]}
                style={styles.button}
                icon={
                  <Icon
                    type={'font-awesome'}
                    name={'arrow-circle-right'}
                    color={'white'}
                    size={16}
                    style={{ marginLeft: 8, marginTop: 3 }}
                  />
                }
                isLoading={false}
                disabled={inviteResponse?.isLoading}
              />
            </View>
          }
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  shareLinkContainer: {
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 8,
    alignSelf: 'center',
    minWidth: 400,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  subHeader: {
    textAlign: 'left',
    color: colors.eerieBlack.opacity40,
    marginTop: 15,
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkInput: {
    flex: 1,
    paddingLeft: 10,
    paddingVertical: 10,
  },
  dataInput: {
    marginRight: 10,
    borderColor: 'transparent',
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
});
