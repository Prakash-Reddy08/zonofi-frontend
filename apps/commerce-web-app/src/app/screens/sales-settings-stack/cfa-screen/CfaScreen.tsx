import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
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
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  CustomSvg,
  EmptyViewNew,
  Environment,
  LinearGradientCard,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
  highlight,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { getConfigValue } from '@zonofi/common';
import { Hoverable } from 'react-native-web-hover';
import { ZoButton } from '@zonofi/zo-components';
import { useNavigationService } from '@zonofi/seller-utilities';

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

  const navigateFunctions = useNavigationService();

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

  // const CreateCFADropdown = () => {
  //   return (
  //     <Hoverable>
  //       {({ hovered }) => (
  //         <CustomPopUp
  //           open={popup}
  //           onOpen={() => setPopup(true)}
  //           onClose={() => setPopup(false)}
  //           icon={
  //             <View
  //               style={[
  //                 {
  //                   flexDirection: 'row',
  //                   display: 'flex',
  //                   alignItems: 'center',
  //                   justifyContent: 'center',
  //                   height: 38,
  //                   borderWidth: 1.2,
  //                   borderRadius: 4,
  //                   borderStyle: 'solid',
  //                   width: 100,
  //                   backgroundColor:
  //                     hovered || popup ? '#e8f4fb' : 'transparent',
  //                   borderColor: hovered || popup ? '#78c4ef' : 'transparent',
  //                 },
  //               ]}
  //             >
  //               <View
  //                 style={{
  //                   backgroundColor: '#33A7E8',
  //                   borderRadius: 15,
  //                   flexDirection: 'row',
  //                   justifyContent: 'center',
  //                   alignItems: 'flex-end',
  //                   marginRight: 4,
  //                   paddingBottom: 0.3,
  //                   height: 18,
  //                   width: 18,
  //                 }}
  //               >
  //                 <span style={{ color: '#fff' }}>+</span>
  //               </View>
  //               <Text
  //                 style={{
  //                   color: '#33A7E8',
  //                   fontFamily: theme.fontConfig.medium.fontFamily,
  //                   fontSize: 16,
  //                   marginBottom: 3,
  //                 }}
  //               >
  //                 Add CFA
  //               </Text>
  //             </View>
  //           }
  //           iconStyles={{
  //             padding: 10,
  //             marginHorizontal: 2,
  //             marginVertical: 4,
  //             fontFamily: theme.fontConfig.bold.fontFamily,
  //             color: colors.steelBlue.color,
  //             cursor: 'pointer',
  //             flexDirection: 'row',
  //             alignItems: 'baseline',
  //             justifyContent: 'space-between',
  //             borderRadius: 4,
  //             backgroundColor: 'inherit',
  //           }}
  //           event="click"
  //           arrow={false}
  //           position={['bottom left', 'bottom right']}
  //           content={
  //             <View
  //               style={{
  //                 backgroundColor: theme.dropDown.background,
  //                 borderWidth: 1,
  //                 borderColor: colors.chineseWhite.primary,
  //                 borderRadius: 6,
  //                 borderStyle: 'solid',
  //               }}
  //             >
  //               <Pressable
  //                 onPress={() => {
  //                   setIsOpenDrawer({ open: true, type: 'new' });
  //                   setPopup(false);
  //                 }}
  //                 style={[
  //                   {
  //                     paddingHorizontal: 14,
  //                     paddingVertical: 10,
  //                     alignItems: 'center',
  //                     flexDirection: 'row',
  //                   },
  //                 ]}
  //               >
  //                 <Icon
  //                   type={'feather'}
  //                   name={'plus-circle'}
  //                   size={18}
  //                   style={{ marginTop: 2, marginLeft: 3, fontWeight: 'bold' }}
  //                 />
  //                 <Text
  //                   style={[
  //                     {
  //                       paddingLeft: 8,
  //                       fontSize: 16,
  //                       color: theme.text.primary,
  //                       fontFamily: theme.fontConfig.regular.fontFamily,
  //                     },
  //                   ]}
  //                 >
  //                   Add CFA
  //                 </Text>
  //               </Pressable>
  //               <Pressable onPress={goToUploadCfa} style={[]}>
  //                 <View
  //                   style={[
  //                     {
  //                       paddingHorizontal: 14,
  //                       paddingVertical: 10,
  //                       alignItems: 'center',
  //                       flexDirection: 'row',
  //                     },
  //                   ]}
  //                 >
  //                   <CustomSvg
  //                     svg={SVGS.UploadIcon}
  //                     colors={{ fill: theme.text.primary }}
  //                   />
  //                   <Text
  //                     style={[
  //                       {
  //                         paddingLeft: 8,
  //                         fontSize: 16,
  //                         color: theme.text.primary,
  //                         fontFamily: theme.fontConfig.regular.fontFamily,
  //                       },
  //                     ]}
  //                   >
  //                     Bulk Upload
  //                   </Text>
  //                 </View>
  //               </Pressable>
  //             </View>
  //           }
  //         />
  //       )}
  //     </Hoverable>
  //   );
  // };

  const CreateCFADropdown = () => {
    return (
      <div className="create-cfa">
        <CustomPopUp
          open={popup}
          onOpen={() => setPopup(true)}
          onClose={() => setPopup(false)}
          event="click"
          arrow={false}
          position={['bottom left', 'bottom right']}
          icon={
            <div className={`create-cfa__trigger ${popup ? 'active' : ''}`}>
              <SHARED_SVGS.AddCircleUnfilled
                color="#33a7e8"
                width={18}
                height={18}
              />
              <span
                className="create-cfa__label"
                style={{
                  ...theme.fontConfig.semiBold,
                  fontWeight: 500,
                }}
              >
                Add CFA
              </span>
            </div>
          }
          content={
            <div className="create-cfa__dropdown">
              <div
                className="create-cfa__item"
                onClick={() => {
                  setIsOpenDrawer({ open: true, type: 'new' });
                  setPopup(false);
                }}
              >
                {/* <Icon type="feather" name="plus-circle" size={18} /> */}
                <img src={SHARED_SVGS.AddCircleBlackIcon} />
                <span
                  style={{
                    ...theme.fontConfig.regular,
                  }}
                >
                  Add CFA
                </span>
              </div>

              <div className="create-cfa__item" onClick={goToUploadCfa}>
                <CustomSvg
                  svg={SVGS.UploadIcon}
                  colors={{ fill: theme.text.primary }}
                />
                <span
                  style={{
                    ...theme.fontConfig.regular,
                  }}
                >
                  Bulk Upload
                </span>
              </div>
            </div>
          }
        />
      </div>
    );
  };

  const onClickEdit = async (selectedCFAId: string) => {
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });
    await cfaDetailsAPI({ cfaId: selectedCFAId, workspaceId: workspaceId });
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
      <View
        style={{
          zIndex: 99999,
          paddingHorizontal: 20,
          paddingVertical: 10,
        }}
      >
        <CustomHeader
          left={['heading']}
          right={['search', 'filter', 'break', 'other', 'break', 'pagination']}
          heading={{ text: 'CFA' }}
          pagination={{
            startRecord: response?.data?.startRecord ?? 0,
            endRecord: response?.data?.endRecord ?? 0,
            totalRecords: response.data?.totalCount ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(response?.data?.totalCount / pageDetails),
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
            placeholderText:
              'Search by CFA Name, Mobile Number, CFA Code, GST Number',
            showSearchCard: showSearchCard,
            isLoading: SearchResponse?.isLoading,
          }}
          extraJSXElements={
            isZonoDigital && isUserPermittedToCreateCFAs
              ? [<CreateCFADropdown />]
              : []
          }
        />
        <AppliedSmartFilterView />
      </View>
      {response?.isUninitialized || response?.isLoading ? (
        <View
          // @ts-ignore
          style={{ height: '83vh' }}
        >
          <TableSkeleton columnCount={5} />
        </View>
      ) : response?.data?.totalCount > 0 ? (
        <CfaList
          onOpenDrawer={onOpenDrawer}
          data={
            isSearchShow
              ? (searchEnterResponse?.data?.cfas ?? [])
              : (response?.data?.cfas ?? [])
          }
          columnConfig={cfaListColumnConfig}
          setSortBy={setSortBy}
          sortDirection={sortDirection}
          setSortDirection={setSortDirection}
          onClickEdit={onClickEdit}
        />
      ) : searchTerm ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoSearchResultsImage}
          heading={'No Search Results Found'}
          text={
            'We couldn’t find any cfas matching your search. Try a different keyword.'
          }
          textContainerStyles={{
            width: '320px',
          }}
        />
      ) : (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoCfaImage}
          text={'No customers added yet, would you like to add now?'}
          button={
            <ZoButton
              onClick={() => {
                setIsOpenDrawer({ open: true, type: 'new' });
              }}
              label={'Add CFA'}
              startIcon={
                <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
              }
              style={{
                width: '115px',
                color: '#ffffff',
                fontSize: '14px',
              }}
            />
          }
        />
      )}
      {open && (
        <CfaDetailsDrawer
          open={open}
          cfaCode={cfaCode}
          onClose={onCloseDrawer}
          locationId={selectedId}
        />
      )}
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
