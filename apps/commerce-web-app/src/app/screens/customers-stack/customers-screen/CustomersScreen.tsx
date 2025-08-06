import React from 'react';
import './customer-screen.scss';
import {
  CustomersData,
  CustomerAddDrawerV2,
  DownloadCustomersDrawer,
  CustomerAttributesDrawer,
  CreateCustomerDropdown,
  CustomerDetailsDrawer,
} from '@zonofi/commerce-customers-stack';
import {
  AppliedSmartFilterView,
  BulkUploadSuccessModal,
  CustomerSegmentDrawer,
  CustomHeader,
  MultiToast,
  Toast,
} from '@zonofi/seller-design-system';
import {
  clearAppliedFilter,
  dispatch,
  updateCreateReturnFromHome,
  updateHeaderVisible,
  ListInputItemOptions,
  StringInputItemOptions,
  SiftScreenEnum,
  updateActionToastDataVisibility,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import {
  AddActionModal,
  EmptyViewNew,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { SearchAndAddProductsHeader } from '@zonofi/commerce-orders-stack';
import { isEmpty } from 'lodash';
import { AssignTeamMemberToCustomer } from '@zonofi/commerce-customers-stack';
import { CfaSelectionModal } from '@zonofi/commerce-common';
import _ from 'lodash';
import { ZoButton } from '@zonofi/zo-components';
import { useCustomerScreen } from './use-customer-screen';

export const CustomersScreen: React.FC = () => {
  const {
    isCfaOrdersToManualOrderFlow,
    isCfaReturnsToManualOrUploadReturnFlow,
    isLedgerFlow,
    theme,
    leftContent,
    customHeaderRightOptions,
    selectedAction,
    selectedTab,
    setSelectedTab,
    tabs,
    startRecord,
    endRecord,
    totalCount,
    pageNo,
    pageSize,
    updatePreferences,
    onSelectPage,
    editIcon,
    additionalColumns,
    updateCustomColumns,
    handleKeyEnter,
    customerSearchListRes,
    loggedInUser,
    isUserPermittedToCreateCustomers,
    popup,
    setPopup,
    setFormEdited,
    setIsOpenDrawer,
    setSelectedAction,
    openCustomFieldsDrawer,
    goToUploadOrder,
    goToSyncCustomers,
    goToUploadCustomersHistory,
    downloadCustomerList,
    setAssignSegments,
    setBulkInvite,
    setRemoveSegments,
    goToBeatPlans,
    appliedFilters,
    searchText,
    listData,
    filterDownloadProduct,
    response,
    getUserViewPreferenceResponse,
    buildData,
    setSortBy,
    sortDirection,
    setSortDirection,
    updatedColumnConfig,
    customerOutstandingResponse,
    navigate,
    bulkInvite,
    assignSegments,
    removeSegments,
    setSelectedId,
    setIsCustomerDetailsDrawerOpen,
    setOpenSelectionModal,
    setCreateReturnType,
    onClickEdit,
    onPressAssignAction,
    selectedRows,
    setSelectedRows,
    openAddActionModal,
    setOpenAddActionModal,
    assignedTeamMembers,
    setAssignedTeamMembers,
    getCustomerDetailsResponse,
    segmentDrawerType,
    tab,
    setSegmentDrawerType,
    selectedId,
    isCustomerDetailsDrawerOpen,
    selectedCustomerCode,
    isOpenDownloads,
    setIsOpenDownloads,
    toastMsg,
    setToastMsg,
    openSelectionModal,
    createReturnType,
    navigateFunctions,
    isOpenDrawer,
    isCustomFieldsDrawerOpen,
    setIsCustomFieldsDrawerOpen,
    closeCustomFieldsDrawer,
    actionToastData,
    showBulkUploadSuccessModal,
    setShowBulkUploadSuccessModal,
    AddActionSubHeader,
    toggleAssignedTeamMemberAction,
    setTab,
  } = useCustomerScreen();

  return (
    <>
      {isCfaOrdersToManualOrderFlow ? (
        <SearchAndAddProductsHeader
          goBack={() => navigate(-1)}
          goBackText={'Search and Add Products'}
        />
      ) : isCfaReturnsToManualOrUploadReturnFlow ? (
        <SearchAndAddProductsHeader
          goBack={() => navigate(-1)}
          goBackText={'Create Return'}
        />
      ) : null}
      <LinearGradient
        colors={[
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
          margin: 8,
          marginTop:
            isCfaOrdersToManualOrderFlow ||
            isCfaReturnsToManualOrUploadReturnFlow
              ? 0
              : 8,
          position: 'relative',
          borderRadius: 6,
          borderWidth: 1,
          borderStyle: 'solid',
          borderColor: '#D9D9D9',
        }}
      >
        <div className="customer-screen-header">
          <CustomHeader
            left={leftContent}
            right={customHeaderRightOptions}
            heading={{
              text:
                selectedAction ||
                (isCfaReturnsToManualOrUploadReturnFlow
                  ? 'Find customer & create return'
                  : isCfaOrdersToManualOrderFlow
                  ? 'Find Customer & add to cart'
                  : isLedgerFlow
                  ? 'Select Customer & Go to Ledger'
                  : ''),
            }}
            tabs={{
              setSelectedTab: (e) => {
                setSelectedTab(e);
              },
              selectedTab: selectedTab,
              tabContent: tabs,
              tabButtonContainerStyles: {
                paddingLeft: 0,
                marginLeft: 0,
                paddingBottom: 0,
              },
              tabTextStyle: {
                fontSize: '16px',
                lineHeight: '22px',
              },
              tabButtonStyle: {
                minWidth: '195px',
                height: '58px',
              },
              tabHeight: 58,
              changeHoverState: true,
            }}
            pagination={{
              startRecord: startRecord,
              endRecord: endRecord,
              totalRecords: totalCount,
              setPageNo: (number) => {
                updatePreferences({ pageNo: number });
              },
              pageNo: pageNo,
              lastPage: Math.ceil(totalCount / pageSize),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.divisions,
                // ListInputItemOptions.groups,
                ListInputItemOptions.customerStatus,
                ListInputItemOptions.onboardingStatus,
              ],
              stringInputItemOptions: [
                StringInputItemOptions.customerCode,
                StringInputItemOptions.mobileNumber,
              ],
              treeInputItemOptions: [
                TreeInputItemOptions.threadRoutes,
                TreeInputItemOptions.threadSegments,
              ],
              sales: editIcon,
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                updateCustomColumns(val.key);
              },
            }}
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: () => null,
              searchData: customerSearchListRes?.data?.customers ?? [],
              showSearchCard: false,
              isLoading: customerSearchListRes?.isLoading,
              showEnterIcon: true,
              placeholderText:
                'Search by Customer Name, Customer Code, Mobile Number',
            }}
            download={{
              onClick: () => setIsOpenDownloads(true),
            }}
            SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            extraJSXElements={
              loggedInUser !== 'distributor' &&
              !isLedgerFlow &&
              isUserPermittedToCreateCustomers
                ? [
                    <CreateCustomerDropdown
                      popup={popup}
                      setPopup={setPopup}
                      setFormEdited={setFormEdited}
                      setIsOpenDrawer={setIsOpenDrawer}
                      setSelectedAction={setSelectedAction}
                      selectedAction={selectedAction}
                      openCustomFieldsDrawer={openCustomFieldsDrawer}
                      goToUploadOrder={goToUploadOrder}
                      goToSyncCustomers={goToSyncCustomers}
                      goToUploadCustomersHistory={goToUploadCustomersHistory}
                      downloadCustomerList={downloadCustomerList}
                      setAssignSegments={setAssignSegments}
                      setBulkInvite={setBulkInvite}
                      setRemoveSegments={setRemoveSegments}
                      isOpenDrawer={isOpenDrawer}
                      onClickDownloadHistory={() => {
                        setIsOpenDownloads(true);
                      }}
                      navigateToBeatPlans={goToBeatPlans}
                    />,
                  ]
                : loggedInUser !== 'distributor'
                ? []
                : []
            }
          />
          <AppliedSmartFilterView
            extraJSXElements={{
              left:
                customerSearchListRes?.data?.customers?.length === 0
                  ? null
                  : [filterDownloadProduct()],
            }}
          />
        </div>
        {response?.isUninitialized ||
        response?.isFetching ||
        response?.isLoading ||
        getUserViewPreferenceResponse?.isUninitialized ||
        getUserViewPreferenceResponse?.isFetching ? (
          <div style={{ flex: 1 }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : listData?.length === 0 ? (
          searchText.length !== 0 ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any customers matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
            />
          ) : !isEmpty(
              Object.entries(appliedFilters).filter(
                ([key]) => key !== 'sortField'
              )
            ) ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoFilteredResults}
              heading={'No Filter Results Found'}
              text={'Adjust the filters to view relevant customers.'}
              button={
                <ZoButton
                  onClick={() => {
                    dispatch(clearAppliedFilter());
                  }}
                  label={'Clear Filter'}
                  className="clear-filter-btn primary-font-semibold"
                />
              }
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoCustomersImage}
              text={'No customers added yet, would you like to add now?'}
              button={
                <ZoButton
                  onClick={() => {
                    setIsOpenDrawer({ open: true, type: 'new' });
                  }}
                  label={'Add Customer'}
                  startIcon={
                    <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
                  }
                  style={{
                    width: '150px',
                    color: '#ffffff',
                    fontSize: '14px',
                  }}
                />
              }
            />
          )
        ) : (
          <div
            style={{
              zIndex: -1,
              flex: 1,
              maxHeight: '91vh',
              display: 'flex',
              flexDirection: 'column',
            }}
            className="customer-screen-list-view"
            id="tour-customer-step-1"
          >
            <CustomersData
              customersList={listData}
              buildData={buildData}
              pageNo={pageNo}
              pageSize={pageSize}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              //@ts-ignore
              columnConfig={updatedColumnConfig}
              customerOutstandingResponse={customerOutstandingResponse?.data}
              navigate={navigate}
              bulkInvite={bulkInvite}
              setBulkInvite={setBulkInvite}
              setAssignSegments={setAssignSegments}
              setRemoveSegments={setRemoveSegments}
              assignSegments={assignSegments}
              removeSegments={removeSegments}
              isCfaOrdersToManualOrderFlow={isCfaOrdersToManualOrderFlow}
              isLedgerFlow={isLedgerFlow}
              isCfaReturnsToManualOrUploadReturnFlow={
                isCfaReturnsToManualOrUploadReturnFlow
              }
              setSelectedId={setSelectedId}
              setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
              setOpenSelectionModal={setOpenSelectionModal}
              setCreateReturnType={setCreateReturnType}
              onClickEdit={onClickEdit}
              assignActionHandler={onPressAssignAction}
              refreshCustomerScreen={() => {
                buildData();
                setSelectedAction('');
                setAssignSegments(false);
                setRemoveSegments(false);
              }}
              setSelectedAction={setSelectedAction}
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
            />
          </div>
        )}
      </LinearGradient>
      <AddActionModal
        isOpen={openAddActionModal}
        headerText={'Assign team members'}
        subHeader={<AddActionSubHeader />}
        onClose={() => {
          setOpenAddActionModal(false);
          setAssignedTeamMembers({
            customerId: '',
            actionType: 'Remove',
            name: '',
            memberList: [],
          });
        }}
      >
        <AssignTeamMemberToCustomer
          customerId={assignedTeamMembers.customerId}
          actionType={assignedTeamMembers.actionType}
          memberList={assignedTeamMembers.memberList}
          toggleAssignedTeamMemberToCustomerAction={
            toggleAssignedTeamMemberAction
          }
          isOpen={openAddActionModal}
          customerDetailsData={getCustomerDetailsResponse?.data}
          handlePostAction={buildData}
        />
      </AddActionModal>
      <CustomerSegmentDrawer
        isOpen={segmentDrawerType !== null}
        tab={tab}
        onClose={() => {
          setSegmentDrawerType(null);
          setIsCustomerDetailsDrawerOpen(true);
        }}
        type={segmentDrawerType}
        selectedCustomers={[{ id: selectedId }]}
      />
      <CustomerDetailsDrawer
        open={isCustomerDetailsDrawerOpen}
        closeDrawer={() => setIsCustomerDetailsDrawerOpen(false)}
        selectedId={selectedId}
        customerCode={selectedCustomerCode}
        setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
        setSegmentDrawerType={setSegmentDrawerType}
        setTab={setTab}
        onClickEdit={onClickEdit}
        assignActionHandler={onPressAssignAction}
      />
      <DownloadCustomersDrawer
        isOpen={isOpenDownloads}
        onClose={() => setIsOpenDownloads(false)}
      />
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
      <CfaSelectionModal
        open={openSelectionModal}
        onClose={() => [
          setOpenSelectionModal(false),
          dispatch(updateCreateReturnFromHome(false)),
        ]}
        onSubmit={() => {
          if (createReturnType === 'manual') {
            navigateFunctions.navigateToCustomerCreateManualReturn();
          } else if (createReturnType === 'upload') {
            navigateFunctions.navigateToCustomerCreateUploadReturn();
          }
          dispatch(updateHeaderVisible(false));
          setOpenSelectionModal(false);
        }}
      />

      <CustomerAddDrawerV2
        getCustomers={buildData}
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer}
        setFormEdited={setFormEdited}
        setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
        customerDetailsResponse={getCustomerDetailsResponse?.data}
        customerDetailsError={getCustomerDetailsResponse?.isError}
        getCustomerDetailsIsLoading={getCustomerDetailsResponse?.isFetching}
        setIsOpenDeatilsDrawer={function (val: boolean): void {}}
        editOpenedFromList={false}
        openCustomFieldsDrawer={() => setIsCustomFieldsDrawerOpen(true)}
      />

      {isCustomFieldsDrawerOpen && (
        <CustomerAttributesDrawer
          drawerOpen={isCustomFieldsDrawerOpen}
          onCloseDrawer={() => {
            closeCustomFieldsDrawer();
          }}
        />
      )}
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
      {showBulkUploadSuccessModal && (
        <BulkUploadSuccessModal
          entityType="customers"
          path="Customers"
          actionMenuText="action menu"
          uploadHistoryText="Bulk Upload History"
          onClose={() => {
            setShowBulkUploadSuccessModal(false);
          }}
          onViewStatus={() => {
            navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_HISTORY);
          }}
        />
      )}
    </>
  );
};
