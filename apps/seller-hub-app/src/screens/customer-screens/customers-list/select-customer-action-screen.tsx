import { useState } from 'react';
import './select-customer-action-screen.scss';
import { BaseLayout, ScreenWrapper } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { isEmpty } from 'lodash';
import {
  CustomerCard,
  CustomerSkeleton,
  EmptyStateView,
  EndListView,
  getTextFromRange,
  HeaderCard,
  SELLER_WEBAPP_ROUTES,
  SpinnerLoader,
  SVGS,
  useScroll,
  useSelectCustomerList,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import { dispatch, updateExtraDetails } from '@zonofi/zono-money-store';

export const SelectCustomerListActionScreen: React.FC<{
  title?: string;
  sendLedger?: boolean;
  onSelectCustomer?: (customer: any) => void;
}> = ({ title = 'Select Customers', sendLedger = false, onSelectCustomer }) => {
  const navigate = useNavigate();

  const [showSearch, setShowSearch] = useState(false);
  const [selectedItems, setSelectedItems] = useState<any>();

  const { customerData, lastItemRef, onScroll, isloading, isEndOfList } =
    useSelectCustomerList();

  const { handleTouchEnd, handleTouchMove, handleTouchStart, scrollRef } =
    useScroll();

  return (
    <ScreenWrapper
      headerProps={{
        title: title,
        rightIcons: [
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
      disableScroll
    >
      <div
        className={`select-customer-list-container ${
          selectedItems ? 'with-padding-bottom' : ''
        }`}
        onScroll={onScroll}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        ref={scrollRef}
      >
        <HeaderCard
          title={'SELECT A CUSTOMER'}
          subtitle={'Select a customer to collect payment'}
        />

        {isloading ? (
          <CustomerSkeleton className="select-customer-list-skeleton-view" />
        ) : (
          <div className="select-customer-list-customer-container">
            {isEmpty(customerData) ? (
              <EmptyStateView imageSrc={SVGS.NoCustomer} message={''} />
            ) : (
              <>
                {customerData.map((item, index) => (
                  <CustomerCard
                    key={item.id}
                    customer={item}
                    onCheckboxToggle={() => setSelectedItems(item)}
                    onCustomerSelect={
                      sendLedger
                        ? () => {
                            dispatch(
                              updateExtraDetails({
                                customerId: item?.id,
                                customerName:
                                  item?.name ?? item?.companyName ?? '',
                                mobile: item?.mobile ?? '',
                              })
                            );
                            navigate(
                              SELLER_WEBAPP_ROUTES.LEDGER_LIST.replace(
                                ':customerId',
                                item?.id
                              )
                            );
                          }
                        : onSelectCustomer
                          ? onSelectCustomer
                          : () => {
                              setSelectedItems(item);
                            }
                    }
                    isFirst={index === 0}
                    isLast={index === customerData.length - 1}
                    selectionMode={sendLedger ? 'null' : 'single'}
                    selectedItem={selectedItems?.id === item.id}
                    titleKey="companyName"
                    fallbackKeys={['supplierName']}
                  />
                ))}
                <div
                  ref={lastItemRef}
                  className="select-customer-list-last-item"
                />
                {!isEndOfList && <SpinnerLoader />}
                {isEndOfList && <EndListView />}
              </>
            )}
          </div>
        )}
      </div>
    </ScreenWrapper>
  );
};
