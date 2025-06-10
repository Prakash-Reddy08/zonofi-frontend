import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  Modal,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { GroupOperations } from '../GroupOperations';
import {
  ThemeContext,
  Avatar,
  AllInclusiveTable,
  colors,
  CustomSvg,
  Button,
  Environment,
  CFA_COMMERCE_APP_ROUTES,
  // finService,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import {
  ColumnKey,
  ColumnConfig,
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
  AssignedTeamMember as MemberList,
  updateActiveTourTooltipIndex,
  getActiveTourTooltipIndex,
  getUserData,
  getWorkspaceId,
  OutstandingCustomersResponse,
} from '@zonofi/seller-rtk-store';
import { CustomFooter, EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import { Modal as RNModal } from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { Image } from 'react-native';
import { useReactTableCell } from '@zonofi/seller-utilities';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getConfigValue, getFormattedAmount } from '@zonofi/common';
import _ from 'lodash';
import { Chips, ChipsListItem } from './components/chips';
import { SegmentActionsFooter } from './components/segment-actions-footer';
import { CustomerSegmentDrawer } from '../customer-segments-drawer/customer-segments-drawer';
import { ZoCustomerDetails } from '@zonofi/zo-components';
import './customers-data.scss';

interface SortBy {
  sortBy: string;
  sortDirection: string;
}

interface Row {
  original: CustomerData;
}

interface AssignedTeamMember {
  customerId: string;
  actionType: 'Remove' | 'Assign';
  name: string;
  memberList: MemberList[];
  customerCode?: string;
}

interface CustomerListProps {
  customersList?: CustomerData[];
  buildData: (data?: SortBy) => Promise<void>;
  pageNo: number;
  pageSize: number;
  bulkInvite: boolean;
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
  onClickEdit?: (id: any, customerCode: string) => any;
  assignActionHandler?: (assignedTeamMember: AssignedTeamMember) => void;
  setBulkInvite?: React.Dispatch<React.SetStateAction<boolean>>;
  setAssignSegments?: React.Dispatch<React.SetStateAction<boolean>>;
  setRemoveSegments?: React.Dispatch<React.SetStateAction<boolean>>;
  assignSegments?: boolean;
  removeSegments?: boolean;
  refreshCustomerScreen?: () => void;
  setSelectedAction?: React.Dispatch<React.SetStateAction<string>>;
  invitationSent?: boolean;
  selectedRows: CustomerData[];
  setSelectedRows: React.Dispatch<React.SetStateAction<CustomerData[]>>;
  customerOutstandingResponse?: OutstandingCustomersResponse[];
}

export const CustomersData: React.FC<CustomerListProps> = ({
  customersList,
  buildData,
  pageNo,
  pageSize,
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
  onClickEdit,
  assignActionHandler,
  bulkInvite,
  setBulkInvite,
  setAssignSegments,
  setRemoveSegments,
  assignSegments,
  removeSegments,
  refreshCustomerScreen,
  setSelectedAction,
  invitationSent,
  selectedRows,
  setSelectedRows,
  customerOutstandingResponse,
}) => {
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);

  const [inviteViaEmail, inviteResponse] = useInviteViaEmailMutation();
  const [bulkinviteViaEmail, bulkinviteViaEmailResponse] =
    useInviteViaEmailMutation();
  const [bulkinviteViaSMS, bulkinviteViaSMSResponse] =
    useInviteViaEmailMutation();

  const [shareInvite, shareInviteResponse] = useLazyGetShareInviteQuery();
  const [inviteSuccessModal, setInviteSuccessModal] = useState(false);
  const [data, setData] = useState<CustomerData>();
  const [editGroupModal, setEditGroupModal] = useState(false);
  const [openShareLinkModal, setOpenShareLinkModal] = useState(false);
  const [segmentDrawerType, setSegmentDrawerType] = useState<
    null | 'remove' | 'assign'
  >(null);
  const [fetchCustomerStatus, customerStatusRes] =
    useInActiveCustomerMutation();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigateTo = useNavigate();
  const location = useLocation();
  const locationStates = location?.state;
  const selectedRowIds = useMemo(() => {
    return selectedRows?.map((item) => item?.id) || [];
  }, [selectedRows]);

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
      <RNModal
        open={inviteSuccessModal}
        onClickClose={() => setInviteSuccessModal(false)}
        customModalStyle={{
          width: '28%',
          padding: '2%',
          borderRadius: 15,
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
        modalContent={
          <>
            <View
              style={{
                justifyContent: 'center',
                marginHorizontal: 'auto',
                alignItems: 'center',
                backgroundColor: theme.enableEdit
                  ? theme.drawer.background
                  : theme.primary,
              }}
            >
              <Image
                source={{ uri: SVGS.AcceptTickPath }}
                style={{
                  height: 100,
                  width: 100,
                  marginTop: 25,
                  marginBottom: 15,
                }}
              />
              <Text
                style={[
                  {
                    marginTop: 10,
                    marginBottom: 45,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    color: theme.text.primary,
                  },
                ]}
              >
                Invite sent successfully
              </Text>
            </View>
            <Button
              variant={'gradient'}
              text={'Done'}
              onPress={() => setInviteSuccessModal(false)}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={[
                {
                  fontFamily: theme.fontConfig.medium.fontFamily,
                  color: colors.white.color,
                },
              ]}
            />
          </>
        }
      />
    );
  };

  const renderAddFirmName = (id: any, customerCode: string) => {
    return (
      <TouchableOpacity
        onPress={() => {
          console.log(customerCode);
          onClickEdit && onClickEdit(id, customerCode);
        }}
      >
        <View
          style={[
            styles.buttonStyle,
            {
              width: 130,
            },
          ]}
        >
          <View
            style={{
              backgroundColor: '#33A7E8',
              borderRadius: 15,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'flex-end',
              marginRight: 4,
              paddingBottom: 0.3,
              height: 18,
              width: 18,
            }}
          >
            <span style={{ color: '#fff' }}>+</span>
          </View>
          <Text
            style={{
              color: '#33A7E8',
              fontFamily: theme.fontConfig.medium.fontFamily,
              fontSize: 14,
              marginBottom: 3,
            }}
          >
            Add Firm Name
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const isPharmconnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const getRowCellDataMap = (
    customersList: CustomerData[],
    pageNo: number,
    pageSize: number
  ) => {
    return customersList.map((item: CustomerData, index: number) => {
      const isChecked = selectedRowIds?.includes(item?.id);
      const notInvited = item?.status === 'N';
      // const segmentsChips: ChipsListItem[] =
      //   item.customer_segment?.map((segment) => {
      //     return {
      //       backgroundColor: '#F5F5F5',
      //       color: '#000',
      //       text: segment.channelName,
      //     };
      //   }) || [];
      // const routeChips: ChipsListItem[] =
      //   item.routes?.map((segment) => {
      //     return {
      //       backgroundColor: '#F5F5F5',
      //       color: '#000',
      //       text: segment.channelName,
      //     };
      //   }) || [];
      const segmentsChips: ChipsListItem[] =
        item?.customer_segment && item?.customer_segment.length > 0
          ? item.customer_segment.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment.channelName,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];

      const routeChips: ChipsListItem[] =
        item?.routes && item?.routes.length > 0
          ? item.routes.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment.channelName,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];

      return {
        checkBox: bulkInvite ? (
          <TouchableOpacity
            onPress={() => {
              if (notInvited) {
                if (isChecked) {
                  setSelectedRows(
                    selectedRows?.filter((x) => x?.id !== item?.id)
                  );
                } else {
                  setSelectedRows([...selectedRows, item]);
                }
              }
            }}
            style={{
              paddingRight: 0,
              paddingLeft: 5,
            }}
            disabled={!notInvited}
          >
            <Image
              source={{
                uri: !notInvited
                  ? SVGS.CheckBoxGrey
                  : isChecked
                  ? SVGS.Checked
                  : SVGS.DefaultCheck,
              }}
              style={[
                {
                  height: 15,
                  width: 15,
                },
              ]}
            />
          </TouchableOpacity>
        ) : assignSegments || removeSegments ? (
          <div
            onClick={() => {
              if (isChecked) {
                setSelectedRows(
                  selectedRows?.filter((x) => x?.id !== item?.id)
                );
              } else {
                setSelectedRows((prev) => [...prev, item]);
              }
            }}
            style={{
              paddingRight: 0,
              paddingLeft: 5,
              cursor: 'pointer',
            }}
          >
            <Image
              source={{
                uri: isChecked ? SVGS.Checked : SVGS.DefaultCheck,
              }}
              style={[
                {
                  height: 15,
                  width: 15,
                },
              ]}
            />
          </div>
        ) : null,
        // slNumber: index + 1,
        slNumber: (pageNo - 1) * pageSize + index + 1,
        customerSelection: {
          slNumber: item?.id,
          title: (
            // <AvatarNameStatus
            //   companyName={
            //     !_.isUndefined(item?.companyName) &&
            //     !_.isEmpty(item?.companyName) &&
            //     !_.isNull(item?.companyName)
            //       ? item?.companyName
            //       : renderAddFirmName(item?.id)
            //   }
            //   profilePic={item.profilePic}
            //   status={item.status}
            //   showStatus={false}
            //   name={item?.name}
            //   onClick={() => {
            //     setSelectedId && setSelectedId(item?.id);
            //     setIsCustomerDetailsDrawerOpen &&
            //       setIsCustomerDetailsDrawerOpen(true);
            //   }}
            //   textOverflowLimit={40}
            // />

            <ZoCustomerDetails
              customer={{
                id: item?.id,
                companyName:
                  !_.isUndefined(item?.companyName) &&
                  !_.isEmpty(item?.companyName) &&
                  !_.isNull(item?.companyName)
                    ? item?.companyName
                    : renderAddFirmName(item?.id, item?.distributorCode),
                customerName: item?.name || 'N/A',
                mobileNumber: item?.phone || '+91 XXXXX XXXXX',
                address: item?.address || 'Address not available',
                invitationNotSent: item?.status === 'N' ?? false,
                invitationSent: item?.status === 'P' ?? false,
                newEntry: item?.status === 'M' ?? false,
                isLocked: item?.isActive === 0,
              }}
              index={index}
              onClick={() => {
                setSelectedId && setSelectedId(item?.id);
                // finService.trackEvent('customer-view-edit', {
                //   user_id: userData?.id,
                //   email: userData?.email,
                //   name: userData?.firstName + ' ' + userData?.lastName,
                //   sellerWorkspaceId: workspaceId,
                // });
                setIsCustomerDetailsDrawerOpen?.(true);
                dispatch(
                  updateActiveTourTooltipIndex(currentTourStepIndex + 1)
                );
              }}
            />

            // <ZoCustomerDetails />
          ),
          // image: bulkInvite ? (
          //   <TouchableOpacity
          //     onPress={() => {
          //       if (notInvited) {
          //         if (isChecked) {
          //           setSelectedRows(
          //             selectedRows?.filter((x) => x?.id !== item?.id)
          //           );
          //         } else {
          //           setSelectedRows([...selectedRows, item]);
          //         }
          //       }
          //     }}
          //     style={{
          //       paddingRight: 20,
          //       paddingLeft: 5,
          //     }}
          //     disabled={!notInvited}
          //   >
          //     <Image
          //       source={{
          //         uri: !notInvited
          //           ? SVGS.CheckBoxGrey
          //           : isChecked
          //           ? SVGS.Checked
          //           : SVGS.DefaultCheck,
          //       }}
          //       style={[
          //         {
          //           height: 15,
          //           width: 15,
          //         },
          //       ]}
          //     />
          //   </TouchableOpacity>
          // ) : assignSegments || removeSegments ? (
          //   <div
          //     onClick={() => {
          //       if (isChecked) {
          //         setSelectedRows(
          //           selectedRows?.filter((x) => x?.id !== item?.id)
          //         );
          //       } else {
          //         setSelectedRows((prev) => [...prev, item]);
          //       }
          //     }}
          //     style={{
          //       paddingRight: 20,
          //       paddingLeft: 5,
          //     }}
          //   >
          //     <Image
          //       source={{
          //         uri: isChecked ? SVGS.Checked : SVGS.DefaultCheck,
          //       }}
          //       style={[
          //         {
          //           height: 15,
          //           width: 15,
          //         },
          //       ]}
          //     />
          //   </div>
          // ) : null,
        },
        customerName: {
          companyName: item?.companyName ? item.companyName : item.name,
          profilePic: item.profilePic,
          status: item.status,
          rootStyle: { position: 'relative' },
          rowIndex: index,
          onClick: () => {
            setSelectedId && setSelectedId(item?.id);
            setIsCustomerDetailsDrawerOpen?.(true);
            setTimeout(
              () =>
                dispatch(
                  updateActiveTourTooltipIndex(currentTourStepIndex + 1)
                ),
              100
            );
          },
          textOverflowLimit: 40,
        },
        status: {
          isActive: item.isActive,
        },
        // customerCode: (<div style={{width:'100px',overflow:"hidden", textOverflow:'ellipsis'}}>{item?.distributorCode}</div>),
        customerCode: (
          <div
            className="customercode_data"
            style={{
              position: 'relative',
              display: 'inline-block',
              width: '100px',
            }}
          >
            <div
              style={{
                width: '100%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                color: '#454545',
                fontFamily: 'Segoe-UI-VF',
              }}
            >
              {item?.distributorCode}
            </div>
            {item?.distributorCode.length > 10 && (
              <span
                style={{
                  visibility: 'hidden',
                  backgroundColor: '#fff',
                  color: '#454545',
                  padding: '6px 16px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  position: 'absolute',
                  top: '20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 1,
                  whiteSpace: 'nowrap',
                  fontSize: '14px',
                  fontFamily: 'Segoe-UI-VF',
                  boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)', // Optional for subtle shadow
                }}
                className="tooltip-text"
              >
                {item?.distributorCode}
              </span>
            )}
          </div>
        ),

        routes: <Chips tags={routeChips} />,
        segments: <Chips tags={segmentsChips} />,
        // priceList: <div>-</div>,
        mobileNumber: item?.phone,
        numberOfDivisions: item?.divisionCount,
        dlNumber: item.dlNumber,
        gstNumber: item.gstin,
        customerGroups: item.customerGroups,
        teamMember: {
          text: 'Assign',
          value: item?.teamMemberCount ?? 0,
          onPress: () => {
            assignActionHandler &&
              assignActionHandler({
                customerId: item.id,
                actionType: item?.teamMemberCount ? 'Remove' : 'Assign',
                name: item?.companyName,
                memberList: [],
                customerCode: item?.distributorCode,
              });
          },
          alignment: 'flex-end',
        },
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
                color: theme.secondary,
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
          onClickEdit: () =>
            onClickEdit &&
            onClickEdit(item?.id ?? '', item?.distributorCode ?? '') 
            // &&
            // finService.trackEvent('customer-view-edit', {
            //   user_id: userData?.id,
            //   email: userData?.email,
            //   name: userData?.firstName + ' ' + userData?.lastName,
            //   sellerWorkspaceId: workspaceId,
            // }),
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
              style={[
                {
                  color: isPharmconnect
                    ? colors.steelBlue.color
                    : theme.secondary,
                  marginLeft: 6,
                },
              ]}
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
        creditLimit: item?.grossCreditLimit || 0,
        city: item?.city,
        outstanding: getFormattedAmount(
          Number(
            (customerOutstandingResponse || [])?.find(
              (customer) => customer?.inviteid === item?.inviteId
            )?.outstandingamount || 0
          )
        ),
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
    return `${protocol}://${window.location.host}/onboarding?inviteId=${
      shareInviteResponse?.data?.inviteId ?? ''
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
        console.log('invite', bulkInvite, assignSegments);
        if (bulkInvite) {
          setSelectedRows(
            customersList?.filter((x) => x?.status === 'N') || []
          );
        } else if (assignSegments || removeSegments) {
          setSelectedRows(customersList || []);
        }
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
    bulkInvite || assignSegments || removeSegments ? checkboxData : undefined
  );

  const inviteAll = (type: string) => {
    const allRequests = selectedRows?.map(async (item) => {
      if (type === 'EMAIL') {
        const response = await bulkinviteViaEmail({
          inviteId: item?.id,
          senderWorkspaceId: item?.senderWorkspaceId,
          reInviteType: type,
        }).unwrap();
        console.log('response: ', response);
        return response;
      } else {
        const response = await bulkinviteViaSMS({
          inviteId: item?.id,
          senderWorkspaceId: item?.senderWorkspaceId,
          reInviteType: type,
        }).unwrap();
        console.log('response: ', response);
        return response;
      }
    });

    Promise.all(allRequests).then((res) => {
      setSelectedRows([]);
      setInviteSuccessModal(true);
      setTimeout(() => {
        buildData();
      }, 2000);
    });
  };

  useEffect(() => {
    if (customerStatusRes?.data?.success) {
      buildData();
    }
  }, [customerStatusRes]);

  useEffect(() => {
    if (inviteResponse?.isSuccess && inviteResponse?.data?.success) {
      setInviteSuccessModal(true);
      setTimeout(() => {
        buildData();
      }, 2500);
    }
  }, [inviteResponse]);

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        // data={getRowCellDataMap(customersList ?? []) ?? []}
        data={getRowCellDataMap(customersList ?? [], pageNo, pageSize) ?? []}
        wrapperClassName="fixActionColumn customer-data-table"
        overrideCellWidth={true}
      />
      {renderModal()}
      {editGroupModal && renderAddTeamModal()}
      <RNModal
        open={openShareLinkModal}
        onClickClose={() => setOpenShareLinkModal(false)}
        modalContent={shareLinkContent()}
      />
      {selectedRows?.length ? (
        bulkInvite ? (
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
                  variant={
                    !bulkinviteViaEmailResponse?.isLoading
                      ? 'gradient'
                      : 'plain'
                  }
                  plainColor={colors.chineseWhite.primary}
                  gradientColors={Object.values(theme.gradientButton)}
                  text={
                    bulkinviteViaEmailResponse?.isLoading
                      ? 'Please wait...'
                      : 'Invite with Email'
                  }
                  onPress={() => inviteAll('EMAIL')}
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
                  disabled={bulkinviteViaEmailResponse?.isLoading}
                />
                <Button
                  variant={
                    !bulkinviteViaSMSResponse?.isLoading ? 'gradient' : 'plain'
                  }
                  plainColor={colors.chineseWhite.primary}
                  gradientColors={Object.values(theme.gradientButton)}
                  text={
                    bulkinviteViaSMSResponse?.isLoading
                      ? 'Please wait...'
                      : 'Invite with SMS'
                  }
                  onPress={() => {
                    setBulkInvite && setBulkInvite(false);
                    inviteAll('SMS');
                  }}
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
                  isLoading={bulkinviteViaSMSResponse?.isLoading}
                  disabled={bulkinviteViaSMSResponse?.isLoading}
                />
              </View>
            }
          />
        ) : null
      ) : null}
      {assignSegments || removeSegments ? (
        <SegmentActionsFooter
          onClearSelection={() => {
            setSelectedRows([]);
          }}
          onClose={() => {
            setSelectedRows([]);
            if (assignSegments) {
              setAssignSegments?.(false);
            } else if (removeSegments) {
              setRemoveSegments?.(false);
            }
            setSelectedAction?.('');
          }}
          primaryBtnAction={() => {
            if (assignSegments) {
              setSegmentDrawerType('assign');
            } else {
              setSegmentDrawerType('remove');
            }
          }}
          selectedCountText={`${selectedRows?.length} Customers Selected`}
          primaryBtnIcon="arrowright"
          primaryBtnText="Select Segments/Routes"
          selectedSegments={selectedRows?.length}
          primaryBtnStyles={{
            width: '120px',
            minHeight: '44px',
          }}
          bgColor={assignSegments ? '#102a43' : '#631805'}
        />
      ) : null}
      {segmentDrawerType !== null && (
        <CustomerSegmentDrawer
          isOpen={segmentDrawerType !== null}
          onClose={() => setSegmentDrawerType(null)}
          type={segmentDrawerType}
          selectedCustomers={selectedRows}
          refreshCustomerScreen={() => {
            refreshCustomerScreen?.();
            setSelectedRows([]);
          }}
        />
      )}
    </>
  );
};

const styles = EStyleSheet.create({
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
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    width: 125,
  },
});
