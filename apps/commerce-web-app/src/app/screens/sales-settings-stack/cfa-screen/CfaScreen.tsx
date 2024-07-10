import {
  DropDownProps,
  EmptyView,
  HeaderDropDown,
  SVGS,
} from '@zonofi/commerce-design-system';
import {
  CfaAddDrawer,
  CfaDetailsDrawer,
  CfaList,
  CfaSearchCard,
} from '@zonofi/commerce-cfa-stack';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  Location,
  UpdateProps,
  dispatch,
  getNavigateFunctions,
  getAppliedFilters,
  getConfigByTableKey,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  updatePaginationKey,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetLocationDetailsByIdQuery,
  ListInputItemOptions,
  isOpenDrawerProps,
} from '@zonofi/seller-rtk-store';
import {
  Environment,
  LinearGradientCard,
  TableSkeleton,
  ThemeContext,
  highlight,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import { getConfigValue } from '@zonofi/common';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [cfaCode, setCfaCode] = useState('');
  const [fetch, response] = useLazyGetAllLocationsQuery();
  const [search, SearchResponse] = useLazyGetAllLocationsQuery();
  const [searchEnter, searchEnterResponse] = useLazyGetAllLocationsQuery();
  const [cfaDetailsAPI, cfaDetailsAPIResponse] =
    useLazyGetLocationDetailsByIdQuery();
  const [popup, setPopup] = useState(false);
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Location[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const columnConfig = useAppSelector(getConfigByTableKey('listCfaConfig'));

  const cfaListColumnConfig = React.useMemo(() => {
    const { options, ...rest } = columnConfig;
    return isZonoDigital ? columnConfig : rest;
  }, [isZonoDigital]);

  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const goToUploadCfa = () => {
    return navigateFunctions.navigateToUploadCfa();
  };
  const isPharmconnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const getData = (filter?: { isActive?: boolean; stateId: any }) => {
    fetch({
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageDetails,
      sortDirection: sortDirection,
      sortBy: sortBy,
      ...filter,
    });
  };
  useEffect(() => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);

    if (selectedFilters) {
      let temp: any[] = [];
      let selectedStatus: any = [];
      let selectedStates: any = [];
      let filterResult: any = [];
      const findStatus = selectedFilters.find((x) => x[0] === 'CFA_Status');
      const findState = selectedFilters.find((x) => x[0] === 'States');
      selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      selectedStates = !_.isUndefined(findState) ? findState[1] : [];
      const final = selectedStates.filter((x) => x.selected).map((x) => x.id);
      selectedFilters
        .filter((x) => x[0] !== 'CFA_Status' && 'States')
        ?.map((x) => (temp = [...temp, ...x[1]]));
      console.log(
        selectedStatus
          .filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        'selectedStatus'
      );
      const finalStatus = selectedStatus
        .filter((x) => x.selected)
        .map((x) => x.id)
        .toString();

      _.isEmpty(finalStatus)
        ? (filterResult = {
            stateId: selectedStates.filter((x) => x.selected).map((x) => x.id),
          })
        : (filterResult = {
            isActive: !_.isEmpty(final)
              ? true
              : selectedStatus
                  .filter((x) => x.selected)
                  .map((x) => x.id)
                  .toString() === 'Unlocked',
            stateId: selectedStates.filter((x) => x.selected).map((x) => x.id),
          });
      getData(filterResult);
    } else {
      getData();
    }
  }, [workspaceId, pageDetails, pageNo, sortDirection, sortBy, appliedFilters]);

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters, pageDetails]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data?.cfas);
    }
  }, [response]);

  useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length]);

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchTerm]);

  const onOpenDrawer = (obj: UpdateProps) => {
    setOpen(true);
    setSelectedId(obj.id);
    setCfaCode(obj.cfaCode);
  };

  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId('');
  };

  const renderSearchCard = (item: any, searchKey: string) => {
    console.log('item', item);
    return (
      <CfaSearchCard
        name={highlight(item?.supplierName, searchKey)}
        code={highlight(item?.fulfillmentLocationCode, searchKey)}
        mobile={item?.phone ?? '-'}
        city={item?.city ?? '-'}
        state={item?.state ?? '-'}
        status={item?.isActive ?? '-'}
        onOpenDrawer={onOpenDrawer}
        id={item?.id}
        enableDivider={true}
      />
    );
  };

  const handleSearch = async (eventType: string) => {
    const params = {
      workspaceId: workspaceId,
      searchKey: searchTerm,
    };

    try {
      if (searchTerm) {
        if (eventType === 'searchTerm') {
          await search(params);
        } else {
          const res = await searchEnter(params);
          if (res?.data?.cfas) {
            setIsSearchShow(true);
          }
        }
      }
    } catch (error) {
      // Handle any errors that occur during the search
      console.error('Error occurred during search:', error);
    }
  };

  useEffect(() => {
    if (searchTerm) {
      setShowSearchCard(true);
      handleSearch('searchTerm');
    }
  }, [workspaceId, searchTerm]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    handleSearch('keyEnter');
  };

  const cfaDropDownItems: DropDownProps[] = [
    {
      name: 'Add CFA',
      icon: {
        iconType: 'feather',
        iconName: 'plus-circle',
        size: 18,
      },
      onClick: () => {
        setIsOpenDrawer({ open: true, type: 'new' });
      },
    },
    {
      name: 'Bulk Upload',
      svgIcon: {
        svg: SVGS.UploadIcon,
        color: theme.text.primary,
      },
      onClick: () => {
        goToUploadCfa();
      },
    },
  ];

  const createCFADropdown = () => {
    return (
      <HeaderDropDown
        leftIcon={
          <Icon
            type={'antdesign'}
            color="#33a7e8"
            name={'pluscircle'}
            size={18}
          />
        }
        dropDownTitle={'Add CFA'}
        doropDownItems={cfaDropDownItems}
      />
    );
  };

  const onClickEdit = (selectedCFAId: string) => {
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });
    cfaDetailsAPI(selectedCFAId);
  };

  const isUserPermittedToCreateCFAs = useGetIsUserPermitted(['cfa_write']);

  return (
    <LinearGradientCard
      colors={Object.values(theme.table.linearGradient)}
      cardStyle={{
        flex: 1,
        overflow: 'hidden',
        borderRadius: 6,
        marginHorizontal: 10,
        marginBottom: 10,
        marginTop: 10,
      }}
    >
      <CustomHeader
        left={['heading']}
        right={['search', 'filter', 'other', 'break', 'pagination']}
        heading={{ text: 'CFA' }}
        pagination={{
          startRecord: response?.data?.startRecord ?? 0,
          endRecord: response?.data?.endRecord ?? 0,
          totalRecords: response.data?.totalRecords ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(response?.data?.totalRecords / pageDetails),
          setPageSize: onSelectPage,
          pageSize: pageDetails,
        }}
        filter={{
          listInputItemOptions: [
            ListInputItemOptions.cfaStatus,
            ListInputItemOptions.states,
          ],
        }}
        search={{
          handleKeyEnter: handleKeyEnter,
          renderSearchCard: renderSearchCard,
          searchData: SearchResponse?.data?.cfas,
          placeholderText: 'Search by CFA Name, Mobile Number, CFA Code',
          showSearchCard: showSearchCard,
          isLoading: SearchResponse?.isLoading,
        }}
        extraJSXElements={
          isZonoDigital && isUserPermittedToCreateCFAs
            ? [createCFADropdown()]
            : []
        }
      />
      <AppliedSmartFilterView />
      <div style={{ flex: 1, zIndex: -1 }}>
        {response?.isFetching || response?.isLoading ? (
          <div style={{ height: '100vh', display: 'flex', flex: 1 }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : response?.data?.totalRecords > 0 ? (
          <CfaList
            onOpenDrawer={onOpenDrawer}
            data={
              isSearchShow
                ? searchEnterResponse?.data?.cfas ?? []
                : response?.data?.cfas ?? []
            }
            columnConfig={cfaListColumnConfig}
            setSortBy={setSortBy}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
            onClickEdit={onClickEdit}
          />
        ) : (
          <EmptyView
            image={SVGS.NoCFA}
            header={'No CFAs records found.'}
            subHeader={''}
            minHeight="83vh"
          />
        )}
      </div>
      <CfaDetailsDrawer
        open={open}
        cfaCode={cfaCode}
        onClose={onCloseDrawer}
        locationId={selectedId}
      />
      {isOpenDrawer.open && (
        <CfaAddDrawer
          isOpenDrawer={isOpenDrawer}
          setIsOpenDrawer={setIsOpenDrawer}
          getCfas={getData}
          cfaResponse={cfaDetailsAPIResponse?.data?.cfa}
          getCfaResponseIsLoading={cfaDetailsAPIResponse?.isFetching}
        />
      )}
    </LinearGradientCard>
  );
};
