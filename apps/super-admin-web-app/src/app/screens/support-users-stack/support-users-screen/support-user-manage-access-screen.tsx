import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  getConfigByTableKey,
  useAppSelector,
  useLazyGetCustomersQuery,
} from '@zonofi/seller-rtk-store';
import {
  ListingPageBaseLayout,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { useContext } from 'react';
import { SupportUserManageAccessList } from './support-user-manage-access-list';

export const SupportUserManageAccessScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const columnConfig = useAppSelector(
    getConfigByTableKey('supportUserManageAccess')
  );
  const [fetchCustomers, customersResponse] = useLazyGetCustomersQuery();

  // pagination variables
  const [pageNo, setPageNo] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  React.useEffect(() => {
    fetchCustomers({
      pageNo,
      pageSize,
    });
  }, [pageNo, pageSize]);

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
            searchData: [],
            handleKeyEnter: () => {},
            showSearchCard: false,
            placeholderText: 'Search by user, mobile number and email Id',
            searchKeyboardHandler: false,
          }}
        />
      </div>
      {customersResponse.isFetching ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <SupportUserManageAccessList
          columnConfig={columnConfig}
          accessList={customersResponse.data?.workspaces ?? []}
        />
      )}
    </ListingPageBaseLayout>
  );
};
