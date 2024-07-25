import React from 'react';
import {
  CustomerData,
  getAppliedFilters,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerListSearchQuery,
  InputItem,
  ListInputItemOptions,
  StringInputItemOptions,
  useAssignTeamMemberOrCustomerMutation,
  useDeleteTeamMemberOrCustomerMutation,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  AssignAction,
  AvatarNameStatus,
  LinearGradientCard,
  SHARED_SVGS,
  ThemeContext,
  colors,
  CustomFooter,
  Button,
  WarningModal,
  ToastType,
  TostMsg,
  TableSkeleton,
} from '@zonofi/shared';
import {
  AddMemberButton,
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
  HeaderFeatures,
  SearchCard,
  Toast,
  Z_PNGS,
} from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Text, TouchableOpacity, View, Image } from 'react-native';
import Icon from 'react-native-easy-icon';

interface AssignCustomerToTeamMemberProps {
  teamMemberId: string;
  actionType?: 'Remove' | 'Assign';
  assignedCustomerList: any[];
  handlePostAction: () => void;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  toastMsg: TostMsg;
}

const customersColumnConfig = {
  customerName: {
    name: 'Customers',
    field: 'checkboxText',
    isCheckboxField: true,
  },
  customerId: { name: 'Customer Id' },
  phone: { name: 'Phone' },
  state: { name: 'State' },
};

export const AssignCustomerToTeamMember: React.FC<
  AssignCustomerToTeamMemberProps
> = ({
  teamMemberId,
  actionType = 'Remove',
  assignedCustomerList,
  handlePostAction,
  setToastMsg,
  toastMsg,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [fetchCustomers, customersResponse] = useLazyGetCustomerListQuery();
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [showSearchCard, setShowSearchCard] = React.useState(true);
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = React.useState(20);
  const [pageNo, setPageNo] = React.useState(1);

  const [openWarningModal, setOpenWarningModal] = React.useState(false);
  const [assignTeamMemberOrCustomer, assignTeamMemberOrCustomerRes] =
    useAssignTeamMemberOrCustomerMutation();
  const [deleteTeamMemberOrCustomer, deleteTeamMemberOrCustomerRes] =
    useDeleteTeamMemberOrCustomerMutation();
  const isLoading =
    assignTeamMemberOrCustomerRes.isLoading ||
    deleteTeamMemberOrCustomerRes.isLoading;
  const onAddMember = (customerIds: string[]) => {
    assignTeamMemberOrCustomer({
      workspaceId,
      customerIds: customerIds,
      teamMemberIds: [teamMemberId],
    });
  };

  const assignedCustomerIds = assignedCustomerList?.map((x) => x?.id);

  const onRemoveMember = (customerIds: string[]) => {
    deleteTeamMemberOrCustomer({
      customerIds: customerIds,
      teamMemberIds: [teamMemberId],
      workspaceId,
    });
  };

  const searchTerm = useAppSelector(getSearchKey);
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const tabs = [
    { tabName: 'All', tabIcon: '' },
    { tabName: 'Assigned', tabIcon: '' },
  ];

  React.useEffect(() => {
    setSelectedIds([]);
  }, [selectedTab]);

  const getCustomerData = async (eventType?: string) => {
    let payloadObj: any = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: pageNo,
      pageSize: pageSize,
    };

    const selectedCustomers: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
        (x) => x.selected
      );
    const selectedRoutes: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
        (x) => x.selected
      );
    const selectedDivisions: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
        (x) => x.selected
      );
    const customerCode =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];
    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }
    const mobileNumber =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];

    const statusCode: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.customerStatus
      ]?.filter((x) => x.selected);
    let isActive;
    let statusArray: boolean[] = [];
    statusCode?.forEach((x) => {
      if (x.value === 'Unlocked') {
        statusArray = [...statusArray, true];
      } else if (x.value === 'Locked') {
        statusArray = [...statusArray, false];
      }
    });
    const onBoardingStatus: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.onboardingStatus
      ]?.filter((x) => x.selected);
    let onboardingStatus;
    onBoardingStatus?.forEach((x) => {
      if (x.value === 'Not Invited') {
        onboardingStatus = 'N';
      } else if (x.value === 'Invited') {
        onboardingStatus = 'P';
      } else if (x.value === 'Accepted') {
        onboardingStatus = 'A';
      }
    });
    if (statusArray?.length > 0) {
      const regexPattern = new RegExp('true');
      isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectedCustomers?.length > 0) {
      payloadObj = {
        ...payloadObj,
        inviteIds: selectedCustomers.map((x) => x.id),
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }

    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }
    if (searchTerm?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: searchTerm };
    }
    if (statusArray?.length > 0) {
      payloadObj = { ...payloadObj, isActive };
    }
    if (onboardingStatus) {
      payloadObj = { ...payloadObj, onboardingStatus };
    }

    const fetch =
      eventType === 'searchTerm' ? fetchCustomerSearchList : fetchCustomers;
    await fetch(payloadObj);
  };
  const renderSearchCard = (item: CustomerData, searchKey: string) => {
    const text = item.isActive === 1 ? 'UNLOCKED' : 'LOCKED';
    const iconName = item.isActive === 1 ? 'unlock' : 'lock';
    const color = item.isActive === 1 ? '#00C17F' : '#C93532';
    const getTag = (text: any, Icon?: JSX.Element, type?: boolean) => {
      return (
        <View
          style={{
            borderRadius: 2,
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
            backgroundColor: type
              ? 'rgba(100, 230, 186, 0.1)'
              : 'rgba(232, 91, 73, 0.1)',
            width: 75,
            height: 18,
            zIndex: 99999,
            position: 'relative',
          }}
        >
          {Icon}
          <Text
            style={{
              fontSize: 10,
              color: color,
            }}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {text}
          </Text>
        </View>
      );
    };
    return (
      <SearchCard
        left={
          <View style={{ height: 51 }}>
            <Text
              style={{
                fontSize: 16,
                paddingBottom: 8,
                color: theme.text.primary,
                fontWeight: '600',
                height: 20,
                marginTop: -4,
              }}
            >
              {item.companyName}
            </Text>
            <View style={{ flexDirection: 'row', marginVertical: 5 }}>
              {getTag(
                text,
                <Icon
                  type={'evilicon'}
                  name={iconName}
                  size={14}
                  color={color}
                />,
                item.isActive === 1 ? true : false
              )}
            </View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
              }}
            >{`${item?.customerCode ?? ''} | Mobile: ${
              item?.mobile ?? ''
            } | City: ${item?.cityName ?? ''}`}</Text>
          </View>
        }
      />
    );
  };
  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getCustomerData('keyEnter');
  };

  React.useEffect(() => {
    if (searchTerm) {
      getCustomerData('searchTerm');
    } else {
      getCustomerData();
    }
  }, [searchTerm, appliedFilters, pageNo, pageSize]);

  React.useEffect(() => {
    if (deleteTeamMemberOrCustomerRes?.isSuccess) {
      handlePostAction();
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: `${selectedIds?.length} Customer${
          selectedIds?.length > 1 ? 's' : ''
        } Removed Successfully`,
        title: ToastType.SUCCESS,
      });
      setSelectedIds([]);
    } else if (deleteTeamMemberOrCustomerRes?.error) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: `Something went wrong`,
        title: ToastType.ERROR,
      });
      setSelectedIds([]);
    }
  }, [deleteTeamMemberOrCustomerRes]);

  React.useEffect(() => {
    if (assignTeamMemberOrCustomerRes?.isSuccess) {
      handlePostAction();
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: `${selectedIds?.length} Customer${
          selectedIds?.length > 1 ? 's' : ''
        } Assigned Successfully`,
        title: ToastType.SUCCESS,
      });
      setSelectedIds([]);
    } else if (deleteTeamMemberOrCustomerRes?.error) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: `Something went wrong`,
        title: ToastType.ERROR,
      });
      setSelectedIds([]);
    }
  }, [assignTeamMemberOrCustomerRes]);

  const getRowCellDataMap = (customers: CustomerData[]) =>
    customers?.map((item: CustomerData) => {
      const isCustomerAdded = assignedCustomerIds?.includes(item?.id);
      return {
        customerName: {
          title: (
            <AvatarNameStatus
              companyName={item?.name ?? '<Not-Available>'}
              profilePic={item.profilePic}
              status={''}
              showStatus={false}
              onClick={() => {}}
              textOverflowLimit={40}
            />
          ),
          image: (
            <TouchableOpacity
              onPress={() => {
                if (selectedIds?.includes(item?.id)) {
                  setSelectedIds(selectedIds?.filter((x) => x !== item?.id));
                } else {
                  setSelectedIds([...selectedIds, item?.id]);
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
              disabled={selectedTab === 0 ? isCustomerAdded : false}
            >
              <Image
                source={{
                  uri:
                    selectedTab === 0 && isCustomerAdded
                      ? SHARED_SVGS.ChechBoxGreySVG
                      : selectedIds?.includes(item?.id)
                      ? SHARED_SVGS.CheckBoxBlueSVG
                      : SHARED_SVGS.CheckBoxDefault,
                }}
                style={[
                  {
                    height: 15,
                    width: 15,
                  },
                ]}
              />
            </TouchableOpacity>
          ),
          profilePic: item?.profilePic,
          onClick: () => {},
          textOverflowLimit: 40,
          isHyperLink: false,
        },

        customerId: item?.customerCode ?? item?.distributorCode ?? '',
        phone: item?.phone ? item.phone.slice(1) : '',
        // @ts-ignore
        state: item?.stateName ?? item?.state ?? '',
      };
    });

  const data = React.useMemo(
    () =>
      (selectedTab === 1
        ? assignedCustomerList
        : customersResponse?.data?.customers) ?? [],
    [actionType, selectedTab, customersResponse, assignedCustomerList]
  );

  const selectedData = data
    ?.filter((item: CustomerData) => !assignedCustomerIds?.includes(item?.id))
    ?.map((x) => x?.id);

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? (selectedTab === 0 &&
            selectedData?.every((x) => selectedIds?.includes(x))) ||
          (selectedTab === 1 && selectedIds?.length === data?.length)
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (
        (selectedTab === 0 &&
          selectedData?.every((x) => selectedIds?.includes(x))) ||
        (selectedTab === 1 && selectedIds?.length === data?.length)
      ) {
        if (selectedTab === 0) {
          if (selectedIds?.every((x) => selectedData?.includes(x))) {
            setSelectedIds([]);
          } else {
            const filteredIds = selectedIds?.filter(
              (y) => !selectedData?.includes(y)
            );
            setSelectedIds(filteredIds);
          }
        } else {
          setSelectedIds([]);
        }
      } else {
        if (selectedTab === 0) {
          const ids_ = data
            ?.filter(
              (item: CustomerData) => !assignedCustomerIds?.includes(item?.id)
            )
            ?.map((x: CustomerData) => x?.id);
          setSelectedIds([...selectedIds, ...ids_]);
        } else {
          setSelectedIds(data?.map((x: CustomerData) => x?.id));
        }
      }
    },
  };

  const addActionTableConfig = useReactTableCell(
    // @ts-ignore
    customersColumnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );
  const rightActions: HeaderFeatures[] =
    selectedTab === 0 ? ['search', 'filter', 'pagination'] : ['other'];
  const leftActions: HeaderFeatures[] = ['heading', 'newTabs'];
  return (
    <LinearGradientCard
      cardStyle={{
        flex: 1,
        borderRadius: 4,
        borderColor: colors.chineseWhite.primary,
        borderWidth: 1,
      }}
    >
      <View>
        <CustomHeader
          left={leftActions}
          right={rightActions}
          heading={{
            fontSize: 16,
            text: '',
          }}
          headingStyle={{
            paddingLeft: 10,
          }}
          pagination={{
            startRecord: customersResponse?.data?.startRecord,
            endRecord: customersResponse?.data?.endRecord,
            totalRecords: customersResponse?.data?.totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(customersResponse?.data?.totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          tabs={{
            setSelectedTab: (e) => {
              setSelectedTab(e);
            },
            selectedTab: selectedTab,
            tabContent: tabs,
            tabHeight: 50,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.divisions,
              ListInputItemOptions.groups,
              ListInputItemOptions.customerStatus,
              ListInputItemOptions.onboardingStatus,
            ],
            stringInputItemOptions: [
              StringInputItemOptions.customerCode,
              StringInputItemOptions.mobileNumber,
            ],
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            searchData: customerSearchListRes?.data?.customers ?? [],
            showSearchCard: showSearchCard,
            isLoading: customerSearchListRes?.isLoading,
            placeholderText:
              'Search by Customer Name, Customer Code, Mobile Number',
          }}
        />
      </View>
      <AppliedSmartFilterView />
      {customersResponse?.isLoading || customersResponse?.isFetching ? (
        <View
          // @ts-ignore
          style={{ height: '72vh' }}
        >
          <TableSkeleton
            // columnCount={Object?.keys(columnConfig)?.length}
            columnCount={5}
          />
        </View>
      ) : (
        <>
          <AllInclusiveTable
            data={getRowCellDataMap(data ?? [])}
            columns={addActionTableConfig}
            tableContainerStyles={{
              zIndex: -1,
            }}
          />
          {actionType === 'Remove' && data?.length === 0 && (
            <EmptyView
              subHeader={''}
              image={Z_PNGS.PeopleGray}
              header={'No Customer Assigned'}
            />
          )}
        </>
      )}

      {(selectedIds.length > 0 || isLoading) && (
        <CustomFooter
          left={
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.bold.fontFamily,
              }}
            >{`${selectedIds.length} Customers Selected`}</Text>
          }
          right={
            <Button
              variant={'gradient'}
              text={selectedTab === 0 ? 'Assign' : 'Remove'}
              onPress={() => {
                if (selectedTab === 0) {
                  onAddMember(selectedIds);
                } else {
                  setOpenWarningModal(true);
                }
              }}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={{
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: colors.white.color,
                fontSize: 16,
                textAlign: 'center',
              }}
              style={{
                paddingVertical: 10,
                borderRadius: 10,
                paddingHorizontal: 15,
              }}
              icon={
                <Icon
                  type={'font-awesome'}
                  name={'arrow-circle-right'}
                  color={'white'}
                  size={16}
                  style={{ marginLeft: 8, marginTop: 3 }}
                />
              }
              isLoading={isLoading}
            />
          }
        />
      )}
      <WarningModal
        open={openWarningModal}
        onClose={() => setOpenWarningModal(false)}
        heading={'Warning!'}
        content={`Are you sure you want to ${actionType.toLocaleLowerCase()} this customer from the list`}
        cancelButton={{
          text: 'Discard',
          onPress: () => setOpenWarningModal(false),
        }}
        primaryButton={{
          text: 'Continue',
          onPress: () => {
            onRemoveMember(selectedIds);
            setOpenWarningModal(false);
          },
        }}
      />
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </LinearGradientCard>
  );
};
