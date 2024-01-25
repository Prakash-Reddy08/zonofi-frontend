import { CustomHeader } from '@zonofi/seller-design-system';
import {
  ListingPageBaseLayout,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import {
  MappedWorskpaceForSupportResponse,
  getConfigByTableKey,
  getSearchKey,
  useAppSelector,
  useLazyGetUserSupportListQuery,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { AddSupportUserAction } from './add-support-user-action';
import './style.css';
import { NewSupportUserList } from './support-users-list';

export const SupportUsers: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const searchTerm = useAppSelector(getSearchKey);
  const [fetchsupportList, supportListResponse] =
    useLazyGetUserSupportListQuery();
  const columnConfig = useAppSelector(getConfigByTableKey('supportUser'));
  const [supportUserList, setSupportUserList] = React.useState<
    MappedWorskpaceForSupportResponse[]
  >([]);

  const getSupportList = () => {
    fetchsupportList('');
  };

  const filterSupportListData = () => {
    return Object.values(supportListResponse.data ?? {})?.filter(
      (user) => user.role === 'support'
    );
  };

  React.useEffect(() => {
    fetchsupportList('');
  }, []);

  React.useEffect(() => {
    if (supportListResponse.isSuccess) {
      setSupportUserList(filterSupportListData());
    }
  }, [supportListResponse]);

  React.useEffect(() => {
    if (searchTerm && searchTerm?.length > 1 && supportUserList.length > 0) {
      setSupportUserList(
        supportUserList.filter(
          (item) =>
            item?.firstName
              ?.toLowerCase()
              ?.includes(searchTerm.toLocaleLowerCase()) ||
            item?.mobile
              ?.toLowerCase()
              ?.includes(searchTerm.toLocaleLowerCase()) ||
            item?.email?.toLowerCase()?.includes(searchTerm.toLocaleLowerCase())
        )
      );
    } else if (searchTerm?.length === 0) {
      setSupportUserList(filterSupportListData());
    }
  }, [searchTerm]);

  return (
    <ListingPageBaseLayout
      colors={Object.values([
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ])}
    >
      <div style={{ paddingLeft: '16px' }}>
        <CustomHeader
          heading={{ text: 'Support User' }}
          left={['heading']}
          right={['search', 'filter', 'break', 'other']}
          filter={{}}
          search={{
            searchData: [],
            handleKeyEnter: () => {},
            showSearchCard: false,
            placeholderText: 'Search by user, mobile number and email Id',
            searchKeyboardHandler: false,
          }}
          extraJSXElements={[
            <AddSupportUserAction getSupportList={getSupportList} />,
          ]}
        />
      </div>
      {supportListResponse?.isUninitialized ||
      supportListResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <NewSupportUserList
          userList={supportUserList}
          // @ts-ignore
          columnConfig={columnConfig}
        />
      )}
    </ListingPageBaseLayout>
  );
};
