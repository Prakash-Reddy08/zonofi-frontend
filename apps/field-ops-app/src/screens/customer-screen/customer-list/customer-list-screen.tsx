import React from 'react';
import {
  AddCustomerModalGroup,
  addCustomerModalGroupRef,
  CustomerCard,
  CustomerSkeleton,
  EndListView,
  FilterButton,
  NetworkStatus,
  SpinnerLoader,
  SVGS,
  TouchableOpacity,
  useCustomerList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  BeatPlanTypeEnum,
  FilterRoute,
  getWorkspace,
  useAppSelector,
} from '@zonofi/zono-money-store';
import './customer-list-screen.scss';
import { isEmpty } from 'lodash';

export const CustomerListScreen: React.FC = () => {
  const workspace = useAppSelector(getWorkspace);
  const {
    customerData,
    lastItemRef,
    onScroll,
    isloading,
    isEndOfList,
    searchKey,
    onAddCustomerPress,
    showSearch,
    setShowSearch,
    onAddRoutePress,
    beatType,
  } = useCustomerList();

  const AddActionButton = ({
    label,
    onPress,
  }: {
    label: string;
    onPress: () => void;
  }) => (
    <div className="customer-bottom-view">
      <TouchableOpacity className="add-view" onPress={onPress}>
        <img src={SVGS.AddCircle} />
        <div className="add-view__text font-semibold">{label}</div>
      </TouchableOpacity>
    </div>
  );

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Add / View Customers',
          subtitle: `Create Customer • ${workspace?.spaceName}`,
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
            {
              icon: <FilterButton route={FilterRoute.Customer} />,
              onPress: () =>
                addCustomerModalGroupRef.current?.openFilterModal(),
            },
          ],
          search: {
            enabled: showSearch,
            placeholderText: 'Search for Customer',
            onSearchAction: () => {
              setShowSearch(false);
            },
          },
        }}
        screenProps={{
          disableScroll: false,
          onScroll,
        }}
      >
        <div className="customer-list-container">
          {isloading ? (
            <CustomerSkeleton className="customer-skeleton-view" />
          ) : isEmpty(customerData) ? (
            <>
              {showSearch && searchKey && (
                <div className="customer-list-container__search-text font-semibold">
                  {`Showing results for “${searchKey}”`}
                </div>
              )}

              <div className="customer-list-empty-view">
                <img src={SVGS.NoCustomerList} />
                <>
                  <div className="customer-list-empty-view__heading font-semibold">
                    {'No Customers'}
                  </div>
                  <div className="customer-list-empty-view__sub-heading font-regular">
                    {'No results that match your search'}
                  </div>
                </>
                <AddActionButton
                  label="Add Customer"
                  onPress={onAddCustomerPress}
                />
              </div>
            </>
          ) : (
            <>
              {showSearch && searchKey ? (
                <div className="customer-list-container__search-text font-semibold">
                  {`Showing results for “${searchKey}”`}
                </div>
              ) : (
                <div className="customer-list-container__heading font-semibold">
                  {'CUSTOMERS'}
                </div>
              )}

              <div className="customer-list-view">
                {customerData.map((item, index) => (
                  <CustomerCard
                    key={item.id}
                    customer={item}
                    isFirst={index === 0}
                    isLast={index === customerData.length - 1}
                    titleKey="name"
                    fallbackKeys={['companyName', 'supplierName']}
                    dividerStyle={'customer-card-divider'}
                    selectionMode={'null'}
                    needArrowRight={false}
                  />
                ))}
                <div ref={lastItemRef} className="customer-last-item" />
                {!isEndOfList && <SpinnerLoader />}
                {isEndOfList && <EndListView />}
              </div>

              {isEndOfList &&
                showSearch &&
                !!searchKey &&
                (customerData?.length > 0 ? (
                  <AddActionButton
                    label={
                      beatType === BeatPlanTypeEnum.Routes
                        ? 'Assign Routes'
                        : 'Assign Beat Plan'
                    }
                    onPress={onAddRoutePress}
                  />
                ) : (
                  <AddActionButton
                    label="Add Customer"
                    onPress={onAddCustomerPress}
                  />
                ))}
            </>
          )}
        </div>
      </BaseLayout>
      <AddCustomerModalGroup ref={addCustomerModalGroupRef} />
      {!showSearch && (
        <div className="customer-floating-view">
          <AddActionButton label="Add Customer" onPress={onAddCustomerPress} />
        </div>
      )}
    </>
  );
};
