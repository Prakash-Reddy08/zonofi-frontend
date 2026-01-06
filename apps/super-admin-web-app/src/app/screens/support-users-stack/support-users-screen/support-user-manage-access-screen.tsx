import React from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  clearAppliedFilter,
  CustomerWorkspace,
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getSearchKey,
  InputItem,
  ListInputItemOptions,
  updateSearchKey,
  useAppSelector,
  useLazyGetCustomersQuery,
} from '@zonofi/seller-rtk-store';
import {
  CustomFooter,
  ListingPageBaseLayout,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { useContext } from 'react';
import { SupportUserManageAccessList } from './support-user-manage-access-list';
import WorkSpaceSearchCard from './workspace-search-card';
import { useLocation, useNavigate } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ZoButton } from '@zonofi/zo-components';
import './support-user.scss';

export const SupportUserManageAccessScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const columnConfig = useAppSelector(
    getConfigByTableKey('supportUserManageAccess')
  );
  const appliedFilters = useAppSelector(getAppliedFilters);
  const location = useLocation();
  const headerText = location.state?.headerText;
  const [fetchCustomers, customersResponse] = useLazyGetCustomersQuery();
  const searchTerm = useAppSelector(getSearchKey);
  const [showSearchCard, setShowSearchCard] = React.useState(true);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  // pagination variables
  const [pageNo, setPageNo] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [isOpenModal, setIsOpenModal] = React.useState(false);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getCustomer('keyEnter');
  };

  const getCustomer = (type) => {
    const selectedPrincipalType: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.accountStatus]?.filter(
        (x) => x.selected
      );
    fetchCustomers({
      pageNo: searchTerm ? 1 : pageNo,
      pageSize: searchTerm ? 20 : pageSize,
      ...(type !== 'KeyEnter' && { searchKey: searchTerm }),
      ...(selectedPrincipalType
        ? { accountStatus: selectedPrincipalType[0]?.id }
        : {}),
    });
  };

  React.useEffect(() => {
    getCustomer('keyEnter');
  }, [pageNo, pageSize, appliedFilters]);

  React.useEffect(() => {
    if (searchTerm?.length > 2) {
      setShowSearchCard(true);
      getCustomer('search');
    }
    setSelectedIds([]);
  }, [searchTerm]);

  React.useEffect(() => {
    dispatch(clearAppliedFilter());
  }, []);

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
          Manage access ({headerText})
        </span>
      </div>
    );
  };

  const renderSearchCard = (item: CustomerWorkspace, searchKey: string) => {
    return <WorkSpaceSearchCard workspacename={item?.spaceName ?? ''} />;
  };
  const onCancelSearch = () => {
    dispatch(updateSearchKey(''));
    fetchCustomers({
      pageNo: 1,
      pageSize: 20,
    });
  };

  // const checkboxData = {
  //   checkboxIcon:
  //     selectedIds?.length === customersResponse?.data?.workspaces?.length
  //       ? SHARED_SVGS.CheckBoxBlueSVG
  //       : selectedIds?.length > 0
  //         ? SHARED_SVGS.Neutral
  //         : SHARED_SVGS.CheckBoxDefault,
  //   handleCheckboxClick: () => {
  //     if (selectedIds?.length > 0) {
  //       setSelectedIds([]);
  //     } else {
  //       setSelectedIds(
  //         customersResponse?.data?.workspaces?.map(({ id }) => id) || []
  //       );
  //     }
  //   },
  // };
  const checkboxData = {
    checkboxIcon: (() => {
      if (selectedIds.length === 0) {
        return SHARED_SVGS.CheckBoxDefault;
      }

      const currentPageIds: string[] =
        customersResponse?.data?.workspaces?.map(
          (workspace: { id: string }) => workspace.id
        ) || [];

      const currentPageSelectedCount = currentPageIds.filter((id) =>
        selectedIds.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.CheckBoxDefault;
      }

      if (currentPageSelectedCount === currentPageIds.length) {
        return SHARED_SVGS.CheckBoxBlueSVG;
      }

      return SHARED_SVGS.Neutral;
    })(),

    handleCheckboxClick: () => {
      const currentPageIds: string[] =
        customersResponse?.data?.workspaces?.map(
          (workspace: { id: string }) => workspace.id
        ) || [];

      const isAllSelected = currentPageIds.every((id) =>
        selectedIds.includes(id)
      );

      if (isAllSelected) {
        // remove only current page ids
        setSelectedIds((prev) =>
          prev.filter((id) => !currentPageIds.includes(id))
        );
      } else {
        // add only missing ids
        setSelectedIds((prev) => [
          ...prev,
          ...currentPageIds.filter((id) => !prev.includes(id)),
        ]);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    undefined,
    () => {},
    checkboxData
  );
  const handleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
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
          right={['search', 'filter', 'pagination']}
          filter={{
            listInputItemOptions: [ListInputItemOptions.accountStatus],
          }}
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
            onCancelSearch: onCancelSearch,
            renderSearchCard: () => null,
            searchData: [],
            showSearchCard: false,
            isLoading: false,
            showEnterIcon: true,
            placeholderText: 'Search by user, mobile number and email Id',
          }}
        />
        <AppliedSmartFilterView />
      </div>
      {customersResponse.isFetching ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <SupportUserManageAccessList
          columnConfig={columns}
          accessList={customersResponse.data?.workspaces ?? []}
          handleSelect={handleSelect}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          setIsOpenModal={setIsOpenModal}
          isOpenModal={isOpenModal}
        />
      )}
      {selectedIds?.length > 0 && (
        <CustomFooter
          left={
            <div className="support-user-manage-footer-left primary-font-regular">
              <span className="support-user-manage-footer-left-count">{`${selectedIds.length} Selected`}</span>
              <span
                className="support-user-manage-footer-left-text-btn"
                onClick={() => {
                  setSelectedIds([]);
                }}
              >
                Clear Selection
              </span>
            </div>
          }
          right={
            <div className="support-user-manage-footer-right">
              <ZoButton
                onClick={() => {
                  setIsOpenModal(true);
                }}
                label={'Add Access'}
                endIcon={<img src={SHARED_SVGS.ArrowRightWhite} alt="" />}
                className="support-user-manage-footer-right-btn"
              />
              <ZoButton
                onClick={() => {
                  setSelectedIds([]);
                }}
                label={''}
                endIcon={<SHARED_SVGS.CloseRedIcon width={20} height={20} />}
                className="support-user-manage-footer-right-close"
              />
            </div>
          }
        />
      )}
    </ListingPageBaseLayout>
  );
};
