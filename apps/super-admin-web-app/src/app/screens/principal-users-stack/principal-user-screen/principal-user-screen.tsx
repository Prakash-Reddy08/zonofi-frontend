import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
  SearchCard,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import {
  CustomerWorkspace,
  DataFlushEnum,
  InputItem,
  ListInputItemOptions,
  MultiToastType,
  PrincipalUser,
  dispatch,
  getActionToastData,
  getAppliedFilters,
  getConfigByTableKey,
  getSearchKey,
  updateActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
  useLazyGetCustomersQuery,
  useLazyWorkspaceDeleteQuery,
} from '@zonofi/seller-rtk-store';
import {
  ListingPageBaseLayout,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  ToastNew,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { dummyUsers } from './dummy-data';
import { PrincipalUserList } from './principal-user-list';
import { AddPrincipalUserAction } from './add-principal-user-action';
import { isEmpty } from 'lodash';
import { AddPrincipalUserModal } from '@zonofi/super-admin-components';
import { PrincipalUserDrawer } from './principal-user-drawer/principal-user-drawer';
// import './style.css';

export const PrincipalUserScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const columnConfig = useAppSelector(getConfigByTableKey('principalUser'));
  const [fetchPrincipals, principalsRes] = useLazyGetCustomersQuery();
  const [dataFlushApiReq, dataFlushApiRes] = useLazyWorkspaceDeleteQuery();
  const [fetchSearchPrincipals, principalsSearchRes] =
    useLazyGetCustomersQuery();
  const [principalUserList, setPrincipalUserList] = React.useState<
    PrincipalUser[]
  >([]);

  const actionToastData = useAppSelector(getActionToastData);

  const [open, setOpen] = React.useState<boolean>(false);

  const [pageNo, setPageNo] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [sortDirection, setSortDirection] = React.useState('ASC');
  const searchKey = useAppSelector(getSearchKey);
  const [sortBy, setSortBy] = React.useState('spaceName');
  const [showSearchCard, setShowSearchCard] = React.useState(true);
  const [openAddPrincipalModal, setOpenAddPrincipalModal] = React.useState<{
    isOpen: boolean;
    text: 'New' | 'Edit';
  }>({
    isOpen: false,
    text: 'New',
  });

  const appliedFilters = useAppSelector(getAppliedFilters);

  const [principalUserId, setPrincipalUserId] = React.useState<string>('');
  console.log(principalUserId, 'return the PrinicpalId');
  const selectedPrincipalType: InputItem[] =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.accountStatus]?.filter(
      (x) => x.selected
    );
  const payloadParams = {
    pageNo: searchKey ? 1 : pageNo,
    pageSize: searchKey ? 20 : pageSize,
    sortBy,
    sortDirection,
    isSeller: true,
    searchKey,
    ...(selectedPrincipalType
      ? { accountStatus: selectedPrincipalType[0]?.id }
      : {}),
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
  }, [pageNo, searchKey, pageSize, sortBy, sortDirection, appliedFilters]);

  React.useEffect(() => {
    if (dataFlushApiRes?.isSuccess) {
      console.log('deleted Success');
      dispatch(
        updateActionToastData({
          visibility: true,
          title: ` Workspaces Deleted Successfully`,
          description: 'Workspaces Deleted Successfully',
          type: MultiToastType.SUCCESS,
        })
      );
      fetchPrincipals(payloadParams);
    }
  }, [dataFlushApiRes]);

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
      <div
        style={{
          paddingLeft: '16px',
          zIndex: 9,
          marginTop: 8,
          marginBottom: 8,
        }}
      >
        <CustomHeader
          heading={{ text: 'Principal User' }}
          left={['heading']}
          right={['search', 'filter', 'pagination', 'break', 'other']}
          filter={{
            listInputItemOptions: [ListInputItemOptions.accountStatus],
          }}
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
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: () => null,
            searchData: principalsSearchRes?.data?.workspaces ?? [],
            showSearchCard: false,
            isLoading: principalsSearchRes?.isLoading,
            showEnterIcon: true,
            placeholderText: 'Search by user, mobile number and email Id',
          }}
          extraJSXElements={[
            <AddPrincipalUserAction
              getUserList={() => {
                fetchPrincipals(payloadParams);
              }}
              openAddPrincipalModal={() => {
                setOpenAddPrincipalModal({
                  isOpen: true,
                  text: 'New',
                });
              }}
            />,
          ]}
        />
      </div>
      <AppliedSmartFilterView />
      {principalsRes.isFetching ? (
        <TableSkeleton columnCount={5} />
      ) : !isEmpty(principalsRes.data?.workspaces) ? (
        <PrincipalUserList
          userList={principalsRes.data?.workspaces ?? []}
          // @ts-ignore
          columnConfig={columnConfig}
          onClickEvent={(id: string, text: string) => {
            setPrincipalUserId(id);
            if (text === 'Edit') {
              setOpenAddPrincipalModal({
                isOpen: true,
                text: 'Edit',
              });
            } else if (text === 'Delete') {
              dataFlushApiReq({
                body: {
                  workspaceId: id,
                  type: DataFlushEnum.ALLDATA,
                },
                params: {},
              });
            } else {
              setOpen(true);
            }
          }}
        />
      ) : (
        <EmptyView
          image={Z_SVGS.InfoIcon}
          header={'No principal user found.'}
        />
      )}
      {openAddPrincipalModal && (
        <AddPrincipalUserModal
          isOpen={openAddPrincipalModal}
          onClose={() => {
            setOpenAddPrincipalModal({
              isOpen: false,
              text: 'New',
            });
            setPrincipalUserId('');
          }}
          principalUserId={principalUserId}
        />
      )}
      <PrincipalUserDrawer
        open={open}
        onCloseDrawer={() => {
          setOpen(false);
        }}
        principalUserId={principalUserId}
        editHandle={() => {
          setOpenAddPrincipalModal({
            isOpen: true,
            text: 'Edit',
          });
        }}
      />
      {actionToastData.visibility && (
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
        />
      )}
    </ListingPageBaseLayout>
  );
};
