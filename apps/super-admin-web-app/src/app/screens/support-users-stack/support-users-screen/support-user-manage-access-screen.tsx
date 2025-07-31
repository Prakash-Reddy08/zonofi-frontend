import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  CustomerWorkspace,
  getConfigByTableKey,
  getSearchKey,
  useAppSelector,
  useLazyGetCustomersQuery,
} from '@zonofi/seller-rtk-store';
import {
  ListingPageBaseLayout,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { useContext } from 'react';
import { SupportUserManageAccessList } from './support-user-manage-access-list';
import WorkSpaceSearchCard from './workspace-search-card';
import { useNavigate } from 'react-router-dom';
import { SupportUserDrawer } from './support-user-drawer/support-user-drawer';

export const SupportUserManageAccessScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const columnConfig = useAppSelector(
    getConfigByTableKey('supportUserManageAccess')
  );
  const [fetchCustomers, customersResponse] = useLazyGetCustomersQuery();
  const searchTerm = useAppSelector(getSearchKey);
  const [showSearchCard, setShowSearchCard] = React.useState(true);
  const [fetchSearchCustomers, customersSearchResponse] =
    useLazyGetCustomersQuery();

  const [open, setOpen] = React.useState(false);

  // pagination variables
  const [pageNo, setPageNo] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getCustomer('keyEnter');
  };

  const [openAddPrincipalModal, setOpenAddPrincipalModal] = React.useState<{
    isOpen: boolean;
    text: 'New' | 'Edit';
  }>({
    isOpen: false,
    text: 'New',
  });

  const [supportUserId, setSupportUserId] = React.useState('');

  const getCustomer = (type) => {
    const fetch = type === 'keyEnter' ? fetchCustomers : fetchSearchCustomers;
    fetch({
      pageNo,
      pageSize,
      searchKey: searchTerm,
    });
  };

  React.useEffect(() => {
    fetchCustomers({
      pageNo,
      pageSize,
    });
  }, [pageNo, pageSize]);

  React.useEffect(() => {
    if (searchTerm?.length > 2) {
      setShowSearchCard(true);
      getCustomer('search');
    }
  }, [searchTerm]);

  const customHeading = () => {
    return (
      <div className="super-admin-manage-access-container">
        <img
          alt="back-btn"
          src={SHARED_SVGS.LeftArrowIcon}
          height={'20px'}
          width={'20px'}
          onClick={() => navigate('/support/users')}
          className="super-admin-manage-access-container-img"
        />
        <span className="super-admin-manage-access-container-text primary-font-semibold">
          Manage access
        </span>
      </div>
    );
  };

  const renderSearchCard = (item: CustomerWorkspace, searchKey: string) => {
    return <WorkSpaceSearchCard workspacename={item?.spaceName ?? ''} />;
  };

  return (
    <ListingPageBaseLayout
      colors={[
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ]}
    >
      <div style={{ paddingLeft: 16, paddingBlock: 4 }}>
        <CustomHeader
          heading={{ text: 'Manage Access' }}
          customHeading={customHeading()}
          left={['heading']}
          right={['search', 'pagination']}
          filter={{}}
          pagination={{
            pageNo,
            pageSize,
            setPageNo,
            setPageSize: onSelectPage,
            startRecord: customersResponse.data?.startRecord ?? 0,
            endRecord: customersResponse.data?.endRecord ?? 0,
            totalRecords: customersResponse.data?.total ?? 0,
            lastPage: Math.ceil(customersResponse.data?.total / pageSize),
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: () => null,
            searchData: customersSearchResponse?.data?.workspaces ?? [],
            showSearchCard: false,
            isLoading: customersSearchResponse?.isLoading,
            showEnterIcon: true,
            placeholderText: 'Search by user, mobile number and email Id',
          }}
        />
      </div>
      {customersResponse.isFetching ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <SupportUserManageAccessList
          columnConfig={columnConfig}
          accessList={customersResponse.data?.workspaces ?? []}
          onClickEvent={(id: string, text: string) => {
            setSupportUserId(id);
            if (text === 'Edit') {
              setOpenAddPrincipalModal({
                isOpen: true,
                text: 'Edit',
              });
            } else {
              setOpen(true);
            }
          }}
        />
      )}
      <SupportUserDrawer
        open={open}
        onCloseDrawer={() => {
          setOpen(false);
        }}
        principalUserId={''}
        editHandle={() => {
          setOpenAddPrincipalModal({
            isOpen: true,
            text: 'Edit',
          });
        }}
      />
    </ListingPageBaseLayout>
  );
};
