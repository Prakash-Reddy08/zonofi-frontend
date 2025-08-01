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
import { AddUserAction } from './add-user-action';
import './style.css';
import { NewSupportUserList } from './support-users-list';
import { SupportUserDrawer } from './support-user-drawer/support-user-drawer';

export const SupportUsers: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const searchTerm = useAppSelector(getSearchKey);
  const [fetchsupportList, supportListResponse] =
    useLazyGetUserSupportListQuery();
  const columnConfig = useAppSelector(getConfigByTableKey('supportUser'));
  const [supportUserList, setSupportUserList] = React.useState<
    MappedWorskpaceForSupportResponse[]
  >([]);
  const [openSupportUserModal, setOpenSupportUserModal] = React.useState<{
    isOpen: boolean;
    text: 'New' | 'Edit';
  }>({
    isOpen: false,
    text: 'New',
  });

  const [supportUserId, setSupportUserId] = React.useState('');
  const [open, setOpen] = React.useState(false);

  const getSupportList = () => {
    fetchsupportList();
  };

  const filterSupportListData = () => {
    return Object.values(supportListResponse.data ?? {})?.filter(
      (user) => user.role === 'support'
    );
  };

  React.useEffect(() => {
    fetchsupportList();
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
          right={['search', 'break', 'pagination', 'other']}
          filter={{}}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => null,
            searchData: [],
            showSearchCard: false,
            isLoading: false,
            showEnterIcon: true,
            placeholderText: 'Search by user, mobile number and email Id',
          }}
          extraJSXElements={[
            <AddUserAction
              getUserList={getSupportList}
              supportUserId={supportUserId}
              openAddSupportUserModal={openSupportUserModal}
              setOpenSupportUserModal={setOpenSupportUserModal}
              setSupportUserId={setSupportUserId}
            />,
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
          onClickEvent={(id: string, text: string) => {
            if (text === 'Details') {
              setOpen(true);
            } else {
              setOpenSupportUserModal({
                isOpen: true,
                text: 'Edit',
              });
            }

            setSupportUserId(id);
          }}
        />
      )}

      <SupportUserDrawer
        open={open}
        onCloseDrawer={() => {
          setOpen(false);
        }}
        supportUserId={supportUserId}
        editHandle={() => {
          setOpenSupportUserModal({
            isOpen: true,
            text: 'Edit',
          });
        }}
      />
    </ListingPageBaseLayout>
  );
};
