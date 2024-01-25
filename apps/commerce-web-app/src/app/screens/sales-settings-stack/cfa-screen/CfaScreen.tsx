import {
  AllInclusiveDrawer,
  CustomPopUp,
  CustomSvg,
  Environment,
  LinearGradientCard,
  LoadingSpinner,
  TableSkeleton,
  ThemeContext,
  colors,
  getConfigValue,
  highlight,
} from '@zonofi/shared';
import React, { useState, useEffect, useContext, useMemo } from 'react';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  CfaFormDetails,
  dispatch,
  getAppliedFilters,
  getConfigByDrawerKey,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  ListInputItemOptions,
  Location,
  updatePaginationKey,
  UpdateProps,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetLocationDetailsByIdQuery,
} from '@zonofi/seller-rtk-store';
import { Pressable, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  CfaDetailsDrawer,
  CfaList,
  CfaSearchCard,
} from '@zonofi/commerce-masters-stack';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { useDrawer } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [cfaCode, setCfaCode] = useState('');
  const [fetch, response] = useLazyGetAllLocationsQuery();
  const [search, SearchResponse] = useLazyGetAllLocationsQuery();
  const [searchEnter, searchEnterResponse] = useLazyGetAllLocationsQuery();
  const [cfaDetailsAPI, cfaDetailsAPIResponse] =
    useLazyGetLocationDetailsByIdQuery();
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
  const [isOpenDrawer, setIsOpenDrawer] = useState<{
    open: boolean;
    type: 'edit' | 'details' | 'new';
  }>({
    open: false,
    type: 'new',
  });

  const drawerConfig = useAppSelector(getConfigByDrawerKey('CFADrawer'));

  const detailsInitialState = useMemo(() => {
    return {
      name: '',
      code: '',
      phone: '',
      email: '',
      address: '',
      pin: '',
      city: '',
      state: '',
      country: '',
      divisions: '',
      customers: '',
    };
  }, []);

  const [cfaDetails, setCfaDetails] =
    useState<CfaFormDetails>(detailsInitialState);
  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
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

  const CreateCFADropdown = () => {
    return (
      <CustomPopUp
        icon={
          <>
            <View
              style={{
                backgroundColor: '#E8F4FA',
                borderWidth: 2,
                borderColor: '#2C9AD9',
                borderRadius: 4,
                borderStyle: 'solid',
                padding: 8,
              }}
            >
              <Text
                style={{
                  color: '#2C9AD9',
                  fontSize: 15,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  fontWeight: theme.fontConfig.semiBold.fontWeight,
                }}
              >
                + Add CFA&nbsp;
                <CustomSvg
                  svg={SVGS.DropDown}
                  colors={{
                    fill: '#2C9AD9',
                  }}
                />
              </Text>
            </View>
          </>
        }
        iconStyles={{
          padding: 10,
          marginHorizontal: 2,
          marginVertical: 4,
          fontFamily: theme.fontConfig.bold.fontFamily,
          color: colors.steelBlue.color,
          cursor: 'pointer',
          flexDirection: 'row',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          borderRadius: 4,
        }}
        event="click"
        arrow={false}
        position={['bottom left', 'bottom right']}
        content={
          <View
            style={{
              backgroundColor: theme.dropDown.background,
              borderWidth: 1,
              borderColor: colors.chineseWhite.primary,
              borderRadius: 6,
              borderStyle: 'solid',
            }}
          >
            <Pressable
              onPress={() => setIsOpenDrawer({ open: true, type: 'new' })}
              style={[
                {
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  alignItems: 'center',
                  flexDirection: 'row',
                },
              ]}
            >
              <Icon
                type={'feather'}
                name={'plus-circle'}
                size={18}
                style={{ marginTop: 2, marginLeft: 3, fontWeight: 'bold' }}
              />
              <Text
                style={[
                  {
                    paddingLeft: 8,
                    fontSize: 16,
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                Add CFA
              </Text>
            </Pressable>
            <Pressable onPress={() => {}} style={[]}>
              <View
                style={[
                  {
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    alignItems: 'center',
                    flexDirection: 'row',
                  },
                ]}
              >
                <CustomSvg
                  svg={SVGS.UploadIcon}
                  colors={{ fill: theme.text.primary }}
                />
                <Text
                  style={[
                    {
                      paddingLeft: 8,
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                >
                  Bulk Upload CFA
                </Text>
              </View>
            </Pressable>
          </View>
        }
      />
    );
  };

  const onCloseAddCfaDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      // getProducts();
    } else {
      setCfaDetails(detailsInitialState);
    }
  };

  const onChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited(true);
    setCfaDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const drawer = useDrawer({
    drawerConfig,
    onChange,
    formDetails: cfaDetails,
    tabIcons: [
      {
        icon: SVGS.Details,
        focused: isPharmconnect ? SVGS.DetailsGreen : SVGS.DetailsBlue,
      },
      {
        icon: SVGS.OtherInfo,
        focused: isPharmconnect ? SVGS.OtherInfoGreen : SVGS.OtherInfoBlue,
      },
    ],
  });

  const onSave = () => {};

  const onClickEdit = (selectedCFAId: string) => {
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });
    cfaDetailsAPI(selectedCFAId);
  };

  useEffect(() => {
    if (cfaDetailsAPIResponse?.isSuccess && cfaDetailsAPIResponse?.data?.cfa) {
      const details = cfaDetailsAPIResponse?.data?.cfa;
      setCfaDetails({
        name: details?.supplierName,
        code: details?.fulfillmentLocationCode,
        phone: details?.phone,
        email: details?.email,
        address: details?.fulfillmentAddress,
        pin: details?.postalCode,
        city: details?.city?.name,
        state: details?.state?.name,
        country: details?.country,
        divisions: details?.numberOfDivisions?.toString(),
        customers: details?.numberOfCustomers?.toString(),
      });
    }
  }, [cfaDetailsAPIResponse]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1 }}
    >
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          width: '99%',
          height: '97%',
          borderRadius: 6,
          marginHorizontal: 10,
          marginBottom: 10,
          marginTop: 10,
        }}
      >
        <View
          style={{
            zIndex: 99999,
            paddingHorizontal: 20,
            paddingVertical: 10,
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
            extraJSXElements={isZonoDigital ? [<CreateCFADropdown />] : []}
          />
          <AppliedSmartFilterView />
        </View>
        {response?.isLoading ? (
          <View style={{ height: '83vh' }}>
            <TableSkeleton columnCount={5} />
          </View>
        ) : (
          <View style={{ height: '95%' }}>
            {response?.data?.totalRecords > 0 ? (
              <CfaList
                onOpenDrawer={onOpenDrawer}
                data={
                  isSearchShow
                    ? searchEnterResponse?.data?.cfas ?? []
                    : response?.data?.cfas ?? []
                }
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                sortBy={sortBy}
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
          </View>
        )}
      </LinearGradientCard>
      <CfaDetailsDrawer
        open={open}
        cfaCode={cfaCode}
        onClose={onCloseDrawer}
        locationId={selectedId}
      />
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddCfaDrawer}
        type={isOpenDrawer?.type}
        isLoading={cfaDetailsAPIResponse?.isLoading}
        isError={cfaDetailsAPIResponse?.isError}
        btnIsLoading={false}
        btnText={false ? 'Please Wait...' : 'Save'}
        isBtnDisabled={false}
        onSubmit={onSave}
        tabs={drawer.tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName="CFA"
      />
    </LinearGradient>
  );
};
