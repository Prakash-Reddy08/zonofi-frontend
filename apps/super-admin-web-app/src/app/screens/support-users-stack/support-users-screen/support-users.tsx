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
    text: 'New' | 'Edit' | 'Details';
  }>({
    isOpen: false,
    text: 'New',
  });
  console.log(openSupportUserModal, 'return theOpenSuppor');

  const [supportUserId, setSupportUserId] = React.useState('');

  const [pageNo, setPageNo] = React.useState(1);
  const [open, setOpen] = React.useState(false);
  const [pageSize, setPageSize] = React.useState(20);

  const getSupportList = () => {
    fetchsupportList();
  };

  const fetchSupportListFn = () => {
    fetchsupportList({
      params: {
        pageNumber: searchTerm ? 1 : pageNo,
        pageSize: searchTerm ? 20 : pageSize,
        searchKey: searchTerm,
      },
    });
  };

  React.useEffect(() => {
    fetchSupportListFn();
  }, [pageNo, pageSize, searchTerm]);

  const filterSupportListData = () => {
    return Object.values(supportListResponse.data?.supportUsers ?? {})?.filter(
      (user: { role?: string }) => user?.role === 'support'
    );
  };

  React.useEffect(() => {
    fetchSupportListFn();
  }, []);

  React.useEffect(() => {
    if (supportListResponse.isSuccess) {
      setSupportUserList(
        filterSupportListData() as MappedWorskpaceForSupportResponse[]
      );
    }
  }, [supportListResponse]);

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
          pagination={{
            startRecord: supportListResponse?.data?.startRecord || 0,
            endRecord: supportListResponse?.data?.endRecord || 0,
            totalRecords: supportListResponse?.data?.totalRecord || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              (supportListResponse?.data?.totalRecord || 0) / pageSize
            ),
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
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
          setSupportUserId(supportUserId);
          setOpenSupportUserModal({
            isOpen: false,
            text: 'Details',
          });
        }}
      />
    </ListingPageBaseLayout>
  );
};
