import React, { useContext, useEffect, useState } from 'react';
import {
  ListingPageBaseLayout,
  ListingPageBodyBaseLayout,
  ThemeContext,
} from '@zonofi/shared';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  LoginOnBehalfModal,
  SupportCustomersList,
} from '@zonofi/support-components';
import {
  CreateUserResponse,
  WorkspaceRoleEntry,
  dispatch,
  getConfigByTableKey,
  getMappingDataForSupportUser,
  getSearchKey,
  updateUser,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetSupportUserWorkSpaceRoleQuery,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useLoginOnBehalfMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { View } from 'react-native';
import { useNavigate } from 'react-router-dom';

const Customers: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const columnConfig = useAppSelector(getConfigByTableKey('supportCustomers'));
  const columns = useReactTableCell(columnConfig);
  const [onLoginOnBehalf, onLoginOnBehalfResponse] = useLoginOnBehalfMutation();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [fetchWorkspaces] = useLazyGetWorkspaceQuery();
  const [loginOnBehalf, setLoginOnBehalf] = useState(false);
  const mappedWorspaceData = useAppSelector(getMappingDataForSupportUser);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const searchText = useAppSelector(getSearchKey);

  const [fetchSupportUser, fetchSupportUserResponse] =
    useLazyGetSupportUserWorkSpaceRoleQuery();

  const [selectedUserData, setSelectedUserData] = useState<WorkspaceRoleEntry>({
    startDate: '',
    endDate: '',
    cfaId: '',
    userType: '',
    workspace: {
      id: '',
      spaceName: '',
      code: null,
      location: null,
      address: null,
      userId: '',
      createdDate: '',
      updatedDate: '',
      updatedBy: null,
      profilePic: null,
      timeZone: '',
      isBuyer: false,
      isSeller: false,
      defaultCurrencyCode: '',
      isoLanguageCode: null,
      isoCountryCode: '',
    },
    workspaceRole: {
      id: '',
      createdDate: '',
      updatedDate: '',
      title: '',
      slug: '',
      isActive: false,
      description: '',
      isSeller: false,
      isBuyer: false,
      parentRoleId: null,
    },
  });

  const handleFetchSupporUser = (searchKey?: string) => {
    fetchSupportUser({
      supportUserId: mappedWorspaceData?.id,
      pageSize: searchKey ? 10 : pageSize,
      pageNumber: searchKey ? 1 : pageNo,
      ...(searchKey ? { searchKey: searchText } : {}),
    });
  };

  const onClearSearch = () => {
    fetchSupportUser({
      supportUserId: mappedWorspaceData?.id,
      pageSize: 10,
      PageNumber: 1,
    });
  };

  React.useEffect(() => {
    handleFetchSupporUser('');
  }, [pageNo, pageSize, mappedWorspaceData]);
  const onSelectCustomer = (data: WorkspaceRoleEntry) => {
    setSelectedUserData(data);
    setLoginOnBehalf(true);
  };
  const handleKeyEnter = () => {
    handleFetchSupporUser(searchText);
  };

  const navigate = useNavigate();
  const loggedInUserType = useGetLoggedInUserType();

  useEffect(() => {
    if (onLoginOnBehalfResponse.isSuccess) {
      setTimeout(() => {
        getUserPermissions()
          .unwrap()
          .then((response) => {
            fetchWorkspaces().then((workspaceResponse) => {
              const userData: CreateUserResponse = {
                id: '',
                mobile: '',
                firstName: selectedUserData.workspace.spaceName,
                workspaceRoles: [selectedUserData.workspaceRole.slug],
                workspaceId: workspaceResponse.data?.[0]?.id,
                role: '',
                ...workspaceResponse.data?.[0]?.user,
              };
              dispatch(updateUser(userData));
            });
          });
      }, 400);
    }
  }, [onLoginOnBehalfResponse]);

  useEffect(() => {
    if (
      ['cfa', 'sales', 'principal', 'distributor'].includes(loggedInUserType)
    ) {
      setTimeout(() => {
        navigate('/admin/home');
      }, 2000);
    }
  }, [loggedInUserType]);

  const onConfirm = () => {
    onLoginOnBehalf({ workspaceId: selectedUserData.workspace.id });
    setLoginOnBehalf(false);
  };
  console.log('modalOpen: ', loginOnBehalf);

  return (
    <ListingPageBaseLayout
      colors={Object.values([
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ])}
    >
      <View style={{ paddingVertical: 10, paddingHorizontal: 4 }}>
        <CustomHeader
          left={['heading']}
          right={['search', 'pagination']}
          heading={{ text: 'Customers' }}
          subHeading={{
            text: 'Below are the list of all principals and distributors assigned to you.',
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: () => null,
            onCancelSearch: onClearSearch,
            searchData: [],
            showSearchCard: false,
            isLoading: false,
            showEnterIcon: true,
            placeholderText: 'Search by Workspaces,Mobile, Name',
          }}
          pagination={{
            startRecord:
              fetchSupportUserResponse?.data?.pagination?.startRecord,
            endRecord: fetchSupportUserResponse?.data?.pagination?.endRecord,
            totalRecords:
              fetchSupportUserResponse?.data?.pagination?.totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              fetchSupportUserResponse?.data?.pagination?.totalCount /
                fetchSupportUserResponse?.data?.pagination?.pageSize
            ),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
        />
      </View>
      <ListingPageBodyBaseLayout>
        <SupportCustomersList
          columns={columns}
          fetchSupportUserResponse={fetchSupportUserResponse}
          onSelectCustomer={onSelectCustomer}
          handleFetchSupporUser={handleFetchSupporUser}
        />
      </ListingPageBodyBaseLayout>
      <LoginOnBehalfModal
        onConfirm={onConfirm}
        modalOpen={loginOnBehalf}
        onClose={() => setLoginOnBehalf(false)}
        selectedUserData={selectedUserData}
      />
    </ListingPageBaseLayout>
  );
};

export const SupportCustomersScreen = Customers;
