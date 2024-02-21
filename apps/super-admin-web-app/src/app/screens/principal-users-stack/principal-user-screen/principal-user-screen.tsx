import { CustomHeader } from '@zonofi/seller-design-system';
import {
  PrincipalUser,
  getConfigByTableKey,
  getSearchKey,
  useAppSelector,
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
  const searchTerm = useAppSelector(getSearchKey);
  const columnConfig = useAppSelector(getConfigByTableKey('principalUser'));
  const [principalUserList, setPrincipalUserList] = React.useState<
    PrincipalUser[]
  >([]);

  React.useEffect(() => {
    setPrincipalUserList(dummyUsers);
  }, []);

  React.useEffect(() => {
    if (searchTerm && searchTerm?.length > 1 && principalUserList.length > 0) {
      const filteredList = principalUserList.filter(
        (item) =>
          item?.firstName
            ?.toLowerCase()
            ?.includes(searchTerm.toLocaleLowerCase()) ||
          item?.mobile
            ?.toLowerCase()
            ?.includes(searchTerm.toLocaleLowerCase()) ||
          item?.email?.toLowerCase()?.includes(searchTerm.toLocaleLowerCase())
      );
      console.log('filteredList', filteredList, searchTerm);
      setPrincipalUserList(filteredList);
    } else if (searchTerm?.length === 0) {
      setPrincipalUserList(dummyUsers);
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
          heading={{ text: 'Principal User' }}
          left={['heading']}
          right={['search', 'break', 'other']}
          filter={{}}
          search={{
            searchData: [],
            handleKeyEnter: () => {},
            showSearchCard: false,
            placeholderText: 'Search by user, mobile number and email Id',
            searchKeyboardHandler: false,
          }}
          extraJSXElements={[
            <AddUserAction getUserList={() => {}} userType="principal" />,
          ]}
        />
      </div>
      {false ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <PrincipalUserList
          userList={principalUserList}
          // @ts-ignore
          columnConfig={columnConfig}
        />
      )}
    </ListingPageBaseLayout>
  );
};
