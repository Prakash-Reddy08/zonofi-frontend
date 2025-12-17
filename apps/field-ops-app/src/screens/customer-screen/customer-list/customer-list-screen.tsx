import { useState } from 'react';
import {
  CustomerCard,
  CustomerSkeleton,
  EndListView,
  FIELD_OPS_ROUTES,
  NetworkStatus,
  SpinnerLoader,
  SVGS,
  TouchableOpacity,
  useCustomerList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';
import './customer-list-screen.scss';
import { isEmpty } from 'lodash';
import { useNavigate } from 'react-router-dom';

export const CustomerListScreen: React.FC = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const [showSearch, setShowSearch] = useState(false);

  const {
    customerData,
    lastItemRef,
    onScroll,
    isloading,
    isEndOfList,
    searchKey,
  } = useCustomerList();

  const AddCustomerButton = () => (
    <div className="customer-bottom-view">
      <TouchableOpacity
        className="add-view"
        onPress={() => navigate(FIELD_OPS_ROUTES.ADD_CUSTOMER)}
      >
        <img src={SVGS.AddCircle} />
        <div className="add-view__text font-semibold">
          {'Add a New Customer'}
        </div>
      </TouchableOpacity>
    </div>
  );

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Add New Customer',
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
                <AddCustomerButton />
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
                  />
                ))}
                <div ref={lastItemRef} className="customer-last-item" />
                {!isEndOfList && <SpinnerLoader />}
                {isEndOfList && <EndListView />}
              </div>

              {isEndOfList && showSearch && searchKey && <AddCustomerButton />}
            </>
          )}
        </div>
      </BaseLayout>
      {!showSearch && (
        <div className="customer-floating-view">
          <AddCustomerButton />
        </div>
      )}
    </>
  );
};
