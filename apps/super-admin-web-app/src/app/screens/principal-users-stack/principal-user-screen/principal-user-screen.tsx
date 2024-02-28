import { CustomHeader, SearchCard } from '@zonofi/seller-design-system';
import {
  CustomerWorkspace,
  PrincipalUser,
  getConfigByTableKey,
  getSearchKey,
  useAppSelector,
  useLazyGetCustomersQuery,
} from '@zonofi/seller-rtk-store';
import {
  ListingPageBaseLayout,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { AddUserAction } from '../../support-users-stack';
import { dummyUsers } from './dummy-data';
import { PrincipalUserList } from './principal-user-list';
// import './style.css';

export const PrincipalUserScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const columnConfig = useAppSelector(getConfigByTableKey('principalUser'));
  const [fetchPrincipals, principalsRes] = useLazyGetCustomersQuery();
  const [fetchSearchPrincipals, principalsSearchRes] =
    useLazyGetCustomersQuery();
  const [principalUserList, setPrincipalUserList] = React.useState<
    PrincipalUser[]
  >([]);

  const [pageNo, setPageNo] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [sortDirection, setSortDirection] = React.useState('ASC');
  const searchKey = useAppSelector(getSearchKey);
  const [sortBy, setSortBy] = React.useState('spaceName');
  const [showSearchCard, setShowSearchCard] = React.useState(true);

  const payloadParams = {
    pageNo,
    pageSize,
    sortBy,
    sortDirection,
    isSeller: true,
    searchKey,
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    fetchPrincipals(payloadParams);
  };

  React.useEffect(() => {
    setPrincipalUserList(dummyUsers);
    if (searchKey) {
      setShowSearchCard(true);
      fetchSearchPrincipals(payloadParams);
    } else {
      fetchPrincipals(payloadParams);
    }
  }, [pageNo, searchKey, pageSize, sortBy, sortDirection]);

  // React.useEffect(() => {
  //   if (searchKey) {
  //     fetchSearchPrincipals(payloadParams);
  //   }
  // }, [searchKey]);

  // React.useEffect(() => {
  //   if (searchKey && searchKey?.length > 1 && principalUserList.length > 0) {
  //     const filteredList = principalUserList.filter(
  //       (item) =>
  //         item?.firstName
  //           ?.toLowerCase()
  //           ?.includes(searchKey.toLocaleLowerCase()) ||
  //         item?.mobile
  //           ?.toLowerCase()
  //           ?.includes(searchKey.toLocaleLowerCase()) ||
  //         item?.email?.toLowerCase()?.includes(searchKey.toLocaleLowerCase())
  //     );
  //     console.log('filteredList', filteredList, searchKey);
  //     setPrincipalUserList(filteredList);
  //   } else if (searchKey?.length === 0) {
  //     setPrincipalUserList(dummyUsers);
  //   }
  // }, [searchKey]);

  const renderSearchCard = (item: CustomerWorkspace, search: string) => {
    return (
      <SearchCard
        left={
          <div
            style={{
              ...theme.fontConfig.semiBold,
              color: theme.text.primary,
              fontSize: 16,
              marginTop: 12,
            }}
          >
            {item?.spaceName ?? ''}
          </div>
        }
        enableDivider={true}
      />
    );
  };

  return (
    <ListingPageBaseLayout
      colors={Object.values([
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ])}
    >
      <div style={{ paddingLeft: '16px', zIndex: 9 }}>
        <CustomHeader
          heading={{ text: 'Principal User' }}
          left={['heading']}
          right={['search', 'pagination', 'break', 'other']}
          filter={{}}
          pagination={{
            pageNo,
            pageSize,
            setPageNo,
            setPageSize,
            startRecord: principalsRes.data?.startRecord ?? 0,
            endRecord: principalsRes.data?.endRecord ?? 0,
            totalRecords: principalsRes.data?.total ?? 0,
            lastPage: (principalsRes.data?.total ?? 0) / pageSize,
          }}
          search={{
            searchData: principalsSearchRes.data?.workspaces ?? [],
            isLoading: principalsSearchRes.isFetching,
            handleKeyEnter,
            showSearchCard: showSearchCard,
            renderSearchCard,
            placeholderText: 'Search by user, mobile number and email Id',
            searchKeyboardHandler: false,
          }}
          extraJSXElements={[
            <AddUserAction
              getUserList={() => {
                fetchPrincipals(payloadParams);
              }}
              userType="principal"
            />,
          ]}
        />
      </div>
      {principalsRes.isFetching ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <PrincipalUserList
          userList={principalsRes.data?.workspaces ?? []}
          // @ts-ignore
          columnConfig={columnConfig}
        />
      )}
    </ListingPageBaseLayout>
  );
};
