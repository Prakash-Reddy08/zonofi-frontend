import React, { useEffect, useState } from 'react';
import './whatsapp-templates-details.scss';
import { WabaTemplatesDetailsHeader } from './components/WabaTemplateDetailsHeader';
import { WabaTemplatesDetailsInformation } from './components/WabaTemplateDetailsInformation';
import CustomHeader, { HeaderFeatures } from '../custom-header/custom-header';
import {
  AllInclusiveTable,
  LinearGradientCard,
  TableSkeleton,
  CreateTemplate,
  resetTemplateStates,
  SHARED_SVGS,
  NewSwitchTabs,
} from '@zonofi/shared';
import { AppliedSmartFilterView } from '../applied-smart-filter-view/applied-smart-filter-view';
import { useWhatsappTemplate } from './components/useWhatsappTemplate';
import { Toast, ToastType } from '../toast/toast';
import {
  dispatch,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
  ListInputItemOptions,
  getAppliedFilters,
  getSelectedFilterIds,
  Languages,
  TemplateStatus,
  getUpdatedToast,
  TemplateCategory,
  updateToast,
  EpochScreenType,
  ConSumptionMetricData,
} from '@zonofi/seller-rtk-store';
import { TemplateSearchCard } from '../template-search-card/template-search-card';
import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';
import { FileUploadOutput, getAmountByCurrencyCode } from '@zonofi/common';
import { CustomDateDropdown } from '../custom-date-dropdown/custom-date-dropdown';
import { useSearchParams } from 'react-router-dom';
import { WabaDetailsDrawer } from './components/wabaDetailsDrawer';

export interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
  extraComponents?: JSX.Element | null;
}

export const WhatsappTemplateDetailsScreen: React.FC = () => {
  const tabs = ['Default Templates', 'Custom Templates'];

  const searchText = useAppSelector(getSearchKey);

  const updatedToast = useAppSelector(getUpdatedToast);

  const {
    columns,
    metricsConfig,
    wabaTemplateList,
    initialJson,
    setInitialJson,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    setMetricPageNo,
    metricPageNo,
    metricPageSize,
    setMetricPageSize,
    getTemplateListDataResponse,
    deleteTemplateApiResponse,
    searchTemplateApiResponse,
    selectedTab,
    setSelectedTab,
    handleGetTemplateList,
    templateCustomResponse,
    getStatusLabel,
    getColor,
    workspaceId,
    searchTemplateApi,
    id,
    updatedDate,
    navgiteToWhatsapp,
    tableData,
    consumptionMetricsResponse,
    metricSummary,
    consumptionMtricColors,
    onRefreshTemplate,
    catalogueDetails,
    makeWabaAsDefaultApi,
    toggleWhatsappCatalogue,
    disconnectWabaUser,
    reSyncWhatsappCatalogue,
    warningModal,
    setWarningModal,
    deleteWabaAccountApi,
    openWabaDetailsDrawer,
    setOpenWabaDetailsDrawer,
    templateTabs,
    selectedTemplateTab,
    setSelectedTemplateTab,
    editFBM,
    setEditFBM,
    editCatalogue,
    setEditCatalogue,
    errorMsg,
    setErrorMsg,
    onChange,
    isINR,
    onSaveFbm,
    isFbmLoading,
    onSyncCatalogue,
    onSaveCatalogue,
    isCatalogueSyncLoading,
    apiResponseData,
    isDataLoading,
  } = useWhatsappTemplate();

  const appliedFilters = useAppSelector(getAppliedFilters);

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  console.log('Initial Json : ', initialJson);

  const RupeeBar = () => {
    const values = metricSummary.map((each) => {
      const cleanCharge = each?.charge.replace(/[^\d.-]/g, '');
      const rupeeValue = parseFloat(cleanCharge);
      return rupeeValue;
    });
    const updatedValue = values.slice(1);
    const total = updatedValue.reduce((acc, val) => acc + val, 0);
    console.log(total, 'return the total');

    const colors = consumptionMtricColors;

    if (total === 0) {
      return (
        <div
          className="rupee-bar-container"
          style={{
            backgroundColor: '#DEDCE0',
          }}
        />
      );
    }

    return (
      <div className="rupee-bar-container">
        {updatedValue.map((value, index) => {
          const percentage = (value / total) * 100;
          return (
            <div
              key={index}
              className="rupee-segment"
              style={{
                width: `${percentage}%`,
                backgroundColor: colors[index % colors.length],
              }}
              title={`₹${value.toFixed(2)} (${percentage.toFixed(1)}%)`}
            />
          );
        })}
      </div>
    );
  };

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setWhatsappTemplateDrawer(true);
  //   }, 2000);

  //   return () => clearTimeout(timer); // Cleanup to prevent memory leaks
  // }, []);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
    extraComponents: null,
  });

  const [appliedFiltersState, setAppliedFiltersState] = useState<any>({
    status: [],
    language: [],
    category: [],
  });

  const [showSearchCard, setShowSearchCard] = useState<boolean>(false);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [prevTab, setPrevTab] = useState(selectedTab);
  const [isTabSwitching, setIsTabSwitching] = useState(false);

  const [uploadedFile, setUploadedFile] = useState<
    FileUploadOutput | any | undefined
  >();
  // const [templateListData, setTemplateListData] = useState([]);

  const getTemplatesSearchList = async (eventType) => {
    if (eventType === 'searchTerm') {
      await searchTemplateApi({
        sellerWorkspaceId: workspaceId,
        payload: {
          wabaId: id,
          platformFlag: selectedTab === 0 ? true : false,
          sellerWorkSpaceId: workspaceId,
          pageNo: pageNo,
          pageSize: 300,
          searchKey: searchText || '',
        },
      });
    } else {
      setIsSearchShow(false);
    }
  };

  const renderSearchCard = (item: any) => {
    return (
      <TemplateSearchCard
        selectedTab={selectedTab}
        updatedDate={updatedDate}
        item={item}
        navigateToWhatsapp={navgiteToWhatsapp}
        templateDetails={item?.templateDetails || item?.templateBody}
        setInitialJson={setInitialJson}
        templateName={
          item?.templateName ||
          item?.templateDetails?.name ||
          item?.templateBody?.name
        }
        templateCategory={
          item?.category ||
          item?.tempmateDetails?.category ||
          item?.templateBody?.category
        }
        templateStatus={
          getStatusLabel(item?.status) ||
          getStatusLabel(item?.templateDetails?.status)
        }
        bgColor={
          getColor(
            getStatusLabel(item?.templateDetails?.status || item?.status)
          ).bgColor
        }
        fontColor={
          getColor(
            getStatusLabel(item?.templateDetails?.status || item?.status)
          ).fontColor
        }
        enableDivider={true}
        pageNo={pageNo.toString()}
        pageSize={pageSize.toString()}
        id={id || ''}
      />
    );
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
  };

  const handleError = (error: FetchBaseQueryError, title: string) => {
    if (error.status === 400) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg:
          (error.data as any)?.message?.message ||
          (error.data as any)?.message ||
          '',
        title,
      });
    } else if (error.status === 500) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: (error.data as any)?.message?.message || 'Internal Server Error !',
        title,
      });
    }
    setTimeout(() => {
      setToastMsg({
        toast: false,
        toastType: ToastType.ERROR,
        title: '',
        msg: '',
      });
    }, 6000);
  };

  useEffect(() => {
    if (
      updatedToast?.toast &&
      updatedToast?.toastType &&
      updatedToast?.msg &&
      updatedToast?.title
    ) {
      console.log(
        'Toast Date from template creation route : ',
        updatedToast?.toast,
        updatedToast?.toastType,
        updatedToast?.msg,
        updatedToast?.title
      );
      setToastMsg({
        toast: updatedToast?.toast,
        toastType: updatedToast?.toastType,
        msg: updatedToast?.msg,
        title: updatedToast?.title,
      });
      setTimeout(() => {
        dispatch(
          updateToast({
            toast: false,
            toastType: ToastType.ERROR,
            msg: '',
            title: '',
          })
        );
        setToastMsg({
          toast: false,
          toastType: ToastType.ERROR,
          msg: '',
          title: '',
        });
      }, 7000);
      // Optional: Clear the state to prevent repeated toasts
      window.history.replaceState({}, document.title);
    }
  }, [updatedToast]);

  useEffect(() => {
    if (getTemplateListDataResponse?.error as FetchBaseQueryError) {
      handleError(
        getTemplateListDataResponse.error as FetchBaseQueryError,
        'GET Request Error!'
      );
    }
  }, [getTemplateListDataResponse]);

  useEffect(() => {
    if (templateCustomResponse?.error as FetchBaseQueryError) {
      handleError(
        templateCustomResponse.error as FetchBaseQueryError,
        'Update Error!'
      );
    }
  }, [templateCustomResponse]);

  useEffect(() => {
    if (searchTemplateApiResponse?.error as FetchBaseQueryError) {
      handleError(
        searchTemplateApiResponse.error as FetchBaseQueryError,
        'Invalid SearchKey'
      );
    }
  }, [searchTemplateApiResponse]);

  useEffect(() => {
    if (deleteTemplateApiResponse?.error as FetchBaseQueryError) {
      handleError(
        deleteTemplateApiResponse.error as FetchBaseQueryError,
        'Failed To Delete'
      );
    }
  }, [deleteTemplateApiResponse]);

  useEffect(() => {
    if (searchText && searchText?.length > 2) {
      console.log('Search Text : ', searchText);
      setShowSearchCard(true);
      getTemplatesSearchList('searchTerm');
      // console.log('templateData = ', templateListData);
    }
    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  useEffect(() => {
    // If tab changed, set flag to show skeleton
    if (prevTab !== selectedTab) {
      setIsTabSwitching(true);
      setPrevTab(selectedTab);
    }
  }, [selectedTab]);

  useEffect(() => {
    // Updating table data once API response is received
    if (!getTemplateListDataResponse.isLoading) {
      setIsTabSwitching(false); // Stop showing skeleton after data loads
    }
  }, [wabaTemplateList, getTemplateListDataResponse.isLoading]);

  useEffect(() => {
    if (appliedFilters && appliedFilters?.listInputItem) {
      setAppliedFiltersState(appliedFilters?.listInputItem);
    }
  }, [appliedFilters]);

  useEffect(() => {
    console.log('appliedFilters : ', appliedFilters);
    const getSelectedStatus = getSelectedIds(
      ListInputItemOptions.TemplateStatus
    );
    const getSelectedCategory = getSelectedIds(
      ListInputItemOptions.TemplateCategory
    );
    const getSelectedLanguage = getSelectedIds(ListInputItemOptions.Language);
    console.log('getSelectedStatus : ', getSelectedStatus);
    console.log('getSelectedCategory : ', getSelectedCategory);
    console.log('getSelectedCategory : ', getSelectedLanguage);

    const filters = {
      status: getSelectedStatus as TemplateStatus[],
      language: getSelectedLanguage as Languages[],
      category: getSelectedCategory as TemplateCategory[],
    };

    handleGetTemplateList(filters);

    // if (appliedFilters?.)
  }, [appliedFilters]);

  useEffect(() => {
    return () => {
      resetTemplateStates();
    };
  }, [selectedTab]);

  const displayRow = (charge, count) => {
    return (
      <div className="consumption-metric-each-container">
        <p className="consumption-metric-each-container-charge">
          {getAmountByCurrencyCode(Number(charge), isINR ? 'INR' : 'USD')}
        </p>
        <p className="consumption-metric-each-container-count">
          Messages {count}
        </p>
      </div>
    );
  };

  const getConsumptionMetric = React.useCallback(() => {
    return consumptionMetricsResponse?.data?.data?.map(
      (item: ConSumptionMetricData, index) => ({
        date: item.date,
        AuthCount: displayRow(
          item?.auth_conversation_charge,
          item?.auth_conversation_count
        ),
        marketingCount: displayRow(
          item?.marketing_conversation_charge,
          item?.marketing_conversation_count
        ),
        serviceCount: displayRow(
          item?.service_conversation_charge,
          item?.service_conversation_count
        ),
        utilityCount: displayRow(
          item?.utility_conversation_charge,
          item?.utility_conversation_count
        ),
      })
    );
  }, [consumptionMetricsResponse]);

  return (
    <>
      <div className="waba-templates-details">
        <div className="waba-templates-details-top-container">
          <WabaTemplatesDetailsHeader
            wabaTemplateList={wabaTemplateList}
            makeWabaAsDefaultApi={makeWabaAsDefaultApi}
            toggleWhatsappCatalogue={toggleWhatsappCatalogue}
            disconnectWabaUser={disconnectWabaUser}
            reSyncWhatsappCatalogue={reSyncWhatsappCatalogue}
            deleteWabaAccountApi={deleteWabaAccountApi}
            setWarningModal={setWarningModal}
            setOpenWabaDetailsDrawer={setOpenWabaDetailsDrawer}
            data={{
              id: getTemplateListDataResponse?.data?.id ?? '',
              wabaId: getTemplateListDataResponse?.data?.wabaId ?? '',
              provider: getTemplateListDataResponse?.data?.provider ?? '',
              status: getTemplateListDataResponse?.data?.status,
              isCatalogueSyncEnable:
                getTemplateListDataResponse?.data?.isCatalogueSyncEnable,
              isCoexistence: getTemplateListDataResponse?.data?.isCoexistence,
            }}
          />
          <WabaTemplatesDetailsInformation
            wabaTemplateList={wabaTemplateList}
            catalogueDetails={catalogueDetails}
            setOpenWabaDetailsDrawer={setOpenWabaDetailsDrawer}
          />
        </div>
        <LinearGradientCard
          cardStyle={{
            marginTop: 12,
            borderRadius: 4,
            flex: 1,
            zIndex: 1,
          }}
        >
          <NewSwitchTabs
            tabs={templateTabs}
            selectedTab={selectedTemplateTab}
            setSelectedTab={(val) => {
              setSelectedTemplateTab(val);
              if (val == 0) {
                setSelectedTab(0);
              }
            }}
            tabButtonContainerStyles={{
              paddingLeft: 16,
              marginLeft: 0,
              paddingBottom: 0,
            }}
            tabTextStyle={{
              fontSize: '14px',
              lineHeight: '22px',
            }}
            tabButtonStyle={{ minWidth: 'auto' }}
            changeHoverState={true}
          />

          {selectedTemplateTab !== 1 && (
            <div style={{ paddingRight: 16, paddingLeft: 16 }}>
              <CustomHeader
                left={['tabs']}
                right={[
                  'search',
                  'filter',
                  'break',
                  // 'refresh',
                  // 'break',
                  // 'columns',
                  // 'calendar',
                  ...(selectedTab === 1
                    ? (['other', 'break'] as HeaderFeatures[])
                    : []),
                  'pagination',
                ]}
                tabs={{
                  setSelectedTab: setSelectedTab,
                  selectedTab: selectedTab,
                  tabContent: tabs,
                }}
                filter={{
                  listInputItemOptions: [
                    ListInputItemOptions.TemplateStatus,
                    ListInputItemOptions.Language,
                    ListInputItemOptions.TemplateCategory,
                  ],
                  stringInputItemOptions: [],
                }}
                pagination={{
                  startRecord:
                    getTemplateListDataResponse?.data?.pagination
                      ?.startRecord || 0,
                  endRecord:
                    getTemplateListDataResponse?.data?.pagination?.endRecord ||
                    0,
                  totalRecords:
                    getTemplateListDataResponse?.data?.pagination?.total || 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    (getTemplateListDataResponse?.data?.pagination?.total ||
                      0) / pageSize
                  ),
                  setPageSize: setPageSize,
                  pageSize: pageSize,
                }}
                search={{
                  renderSearchCard: renderSearchCard,
                  handleKeyEnter: handleKeyEnter,
                  showSearchCard: showSearchCard,
                  searchData: searchTemplateApiResponse?.data?.wabaTemplates
                    ? searchTemplateApiResponse?.data?.wabaTemplates
                    : [],
                  isLoading: searchTemplateApiResponse?.isLoading,
                  onCancelSearch: () => dispatch(updateSearchKey('')),
                  placeholderText:
                    'Search by Template name, Template Category, Template Status',
                }}
                extraJSXElements={
                  selectedTab
                    ? [
                        <CreateTemplate
                          setInitialJson={setInitialJson}
                          pageNo={pageNo.toString()}
                          pageSize={pageSize.toString()}
                          wabaId={id || ''}
                        />,
                      ]
                    : []
                }
              />
            </div>
          )}

          {selectedTemplateTab === 1 ? (
            <div className="consumption-metrics-container">
              <div className="consumption-metrics-container-header">
                <div className="consumption-metrics-container-header-left">
                  <h1 className="consumption-metrics-container-header-left-title">
                    Usage
                  </h1>
                  <p className="consumption-metrics-container-header-left-para">
                    Analytics shown are for the past 30days{' '}
                  </p>
                </div>
                <CustomDateDropdown
                  epochScreenType={EpochScreenType.CONSUMPTION_METRICS}
                  background={'shaded'}
                />
              </div>
              <div className="consumption-metrics-container-summery">
                <div className="consumption-metrics-container-summery-credits">
                  {metricSummary.map((eachCredit, index) => (
                    <div
                      className="consumption-metrics-container-summery-credits-each"
                      key={index}
                    >
                      <p className="consumption-metrics-container-summery-credits-each-text">
                        {eachCredit.label}{' '}
                        <span
                          className="consumption-metrics-container-summery-credits-each-text-color"
                          style={
                            eachCredit.label !== 'Total Messages'
                              ? {
                                  backgroundColor:
                                    consumptionMtricColors[index - 1],
                                }
                              : {}
                          }
                        ></span>
                      </p>
                      <p className="consumption-metrics-container-summery-credits-each-rupee">
                        {eachCredit?.charge}
                      </p>
                      <p className="consumption-metrics-container-summery-credits-each-msg">
                        {eachCredit.label === 'Total Credits'
                          ? 'Total Messages'
                          : 'Messages'}{' '}
                        {eachCredit.value}
                      </p>
                    </div>
                  ))}
                </div>
                {consumptionMetricsResponse?.data?.data && (
                  <div className="bar-container">{RupeeBar()}</div>
                )}
                <div className="consumption-metrics-container-Info">
                  <img
                    alt=""
                    src={SHARED_SVGS?.InfoIconBlack}
                    width={20}
                    height={20}
                  />
                  <span className="consumption-metrics-container-Info-text">
                    Whatsapp message rate ₹0.12/utility message, ₹0.88/marketing
                    message
                  </span>
                </div>
              </div>
              <div className="consumption-metrics-container-history">
                <div className="consumption-metrics-container-history-header">
                  <CustomHeader
                    left={['heading']}
                    heading={{ text: 'Consumption History' }}
                    subHeading={{
                      text: 'See how your message credits have been utilized in the table below.',
                      textColor: '#8C8C8C',
                      fontSize: 12,
                    }}
                    right={[]}
                    headingStyle={{
                      fontFamily: 'Segoe-UI-SemiBold',
                      fontSize: 16,
                    }}
                    pagination={{
                      startRecord: 0,
                      endRecord: 0,
                      totalRecords: 0,
                      setPageNo: setMetricPageSize,
                      pageNo: metricPageNo,
                      lastPage: Math.ceil(0),
                      setPageSize: setMetricPageSize,
                      pageSize: metricPageSize,
                    }}
                  />
                </div>
                <div className="allInclusive-templateDetails-screen">
                  <AllInclusiveTable
                    columns={metricsConfig}
                    data={getConsumptionMetric() || []}
                    overrideCellWidth={true}
                    headerPaddingLeft={28}
                    customStyles={{
                      borderTop: '1px solid #EEEFF2',
                      borderBottom: '1px solid #EEEFF2',
                    }}
                    wrapperClassName={'fixActionColumn'}
                  />
                </div>
              </div>
            </div>
          ) : (
            <>
              <AppliedSmartFilterView />
              <div className="waba-templates-details-table-wrapper">
                {getTemplateListDataResponse.isLoading &&
                (tableData.length === 0 || isTabSwitching) ? (
                  <div style={{ flex: 1, display: 'flex' }}>
                    <TableSkeleton columnCount={5} />
                  </div>
                ) : (
                  <AllInclusiveTable
                    columns={columns}
                    data={tableData || []}
                    overrideCellWidth={true}
                    customStyles={{
                      borderTop: '1px solid #EEEFF2',
                      borderBottom: '1px solid #EEEFF2',
                    }}
                    wrapperClassName={
                      'fixActionColumn  custom-table custom-whatsapp-template-table'
                    }
                  />
                )}
              </div>
            </>
          )}
        </LinearGradientCard>
        {/* <WabaTemplateDetails
          whatsappTemplateDrawer={whatsappTemplateDrawer}
          setWhatsappTemplateDrawer={setWhatsappTemplateDrawer}
          initialJson={initialJson}
          templateDetails={templateDetails}
          setTemplateDetails={setTemplateDetails}
          handleGetTemplateList={handleGetTemplateList}
          templateCustom={templateCustom}
          templateCustomResponse={templateCustomResponse}
          updatedDate={updatedDate}
          templateItemData={templateItemData}
          wabaUser={wabaTemplateList?.displayName}
          uploadedFile={uploadedFile}
          setUploadedFile={setUploadedFile}
        /> */}
        <WabaDetailsDrawer
          isOpen={openWabaDetailsDrawer}
          onClose={() => {
            setOpenWabaDetailsDrawer(false);
          }}
          isDataLoading={isDataLoading}
          apiResponseData={apiResponseData}
          data={wabaTemplateList}
          editFBM={editFBM}
          setEditFBM={setEditFBM}
          editCatalogue={editCatalogue}
          setEditCatalogue={setEditCatalogue}
          errorMsg={errorMsg}
          setErrorMsg={setErrorMsg}
          onChange={onChange}
          isFbmLoading={isFbmLoading}
          onSaveFbm={onSaveFbm}
          isCatalogueSyncLoading={isCatalogueSyncLoading}
          onSaveCatalogue={onSaveCatalogue}
          onSyncCatalogue={onSyncCatalogue}
        />
      </div>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
        extraComponents={toastMsg.extraComponents}
      />
    </>
  );
};
