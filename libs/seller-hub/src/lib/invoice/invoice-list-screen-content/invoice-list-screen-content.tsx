import React, { useEffect } from 'react';
import {
  APP_TYPE,
  FilterRoute,
  Invoice,
  getAppState,
  getSearchKey,
  getSelectedItemIds,
  getSendInvoiceType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useInvoiceList } from '../hooks';
import './invoice-list-screen-content.scss';
import {
  ChipFilters,
  CommonButton,
  EmptyStateView,
  EndListView,
  ListSkeleton,
  SpinnerLoader,
  WrapperdFilterButton,
  searchComponents,
} from '../../components';
import { useScroll } from '../../hooks';
import { SVGS } from '../../assets';
import { InvoiceCard } from '../invoice-card';
import { isEmpty } from 'lodash';
import {
  FIELD_OPS_ROUTES,
  SELLER_WEBAPP_ROUTES,
  SearchConfig,
} from '../../constants';
import { useLocation, useNavigate } from 'react-router-dom';

interface InvoiceListScreenContentProps {
  setInvoiceData?: React.Dispatch<React.SetStateAction<Invoice[]>>;
  selectInvoice?: boolean;
  setSelectInvoice?: (value: boolean) => void;
  setShowSearch?: (val: boolean) => void;
  searchConfig?: SearchConfig;
  setShowFilter?: (val: boolean) => void;
}

export const InvoiceListScreenContent: React.FC<
  InvoiceListScreenContentProps
> = ({
  setInvoiceData = () => {},
  selectInvoice = false,
  setSelectInvoice = () => {},
  searchConfig = {} as SearchConfig,
  setShowSearch = () => {},
  setShowFilter = () => {},
}) => {
  const navigate = useNavigate();
  const path = useLocation().pathname;

  const {
    isLoading,
    invoiceData,
    onInvoiceItemPress,
    lastItemRef,
    onSearchCancel,
    isEndOfList,
    onScroll,
    chips,
    handleShareInvoice,
  } = useInvoiceList({ selectInvoice, setSelectInvoice });

  const appState = useAppSelector(getAppState);
  const searchKey = useAppSelector(getSearchKey);
  const sendInvoicesType = useAppSelector(getSendInvoiceType);
  const selectedInvoiceIds = useAppSelector(getSelectedItemIds);

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  const onContinuePress = () => {
    const routeToNavigate =
      appState === APP_TYPE.SELLER_HUB
        ? SELLER_WEBAPP_ROUTES
        : FIELD_OPS_ROUTES;
    navigate(routeToNavigate.VIEW_SELECTED_INVOICES);
  };

  useEffect(() => {
    setInvoiceData(invoiceData ?? []);
  }, [invoiceData]);

  const searchProp =
    appState === APP_TYPE.FIELDS_OPS
      ? { search: searchComponents({ searchConfig, setShowSearch }) }
      : undefined;

  const filter =
    appState === APP_TYPE.FIELDS_OPS
      ? {
          icon: (
            <div className="filter">
              <WrapperdFilterButton
                key={path}
                route={FilterRoute.Invoice}
                color="#000000"
                onClick={() => setShowFilter(true)}
              />
            </div>
          ),
        }
      : undefined;

  return (
    <>
      <div
        className={`invoice-list-content ${
          selectedInvoiceIds?.length > 0 ? 'invoice-list-content-selected' : ''
        }`}
        onScroll={onScroll}
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {chips && (
          <ChipFilters
            sections={chips}
            chipFilterStyles={{
              marginTop: '-12px',
              marginLeft: '-16px',
              alignSelf: 'flex-start',
              width: 'calc(100% + 32px)',
              position: 'sticky',
              top: '-16px',
              left: '-16px',
              ...(appState === APP_TYPE.FIELDS_OPS &&
                searchConfig?.enabled && { padding: 0 }),
            }}
            {...(searchProp && searchProp)}
            filter={filter}
          />
        )}
        {searchConfig.enabled && searchKey.length > 0 && (
          <div className="invoice-search-info font-regular">
            <span className="">
              RESULTS FOR{' '}
              <span className="font-semibold">{`"${searchKey}"`}</span>
            </span>
            <span className="clear-btn font-semibold" onClick={onSearchCancel}>
              CLEAR
            </span>
          </div>
        )}
        {isLoading ? (
          <ListSkeleton className="invoice-list-screen-skeleton" />
        ) : isEmpty(invoiceData) ? (
          <EmptyStateView
            imageSrc={SVGS.NoInvoicesFound}
            message={'No Invoices Found'}
          />
        ) : (
          invoiceData?.map((invoiceItem) => (
            <InvoiceCard
              key={invoiceItem.id}
              invoiceItem={invoiceItem}
              onInvoiceItemPress={onInvoiceItemPress}
              showSelection={sendInvoicesType?.length !== 0}
              setSelectInvoice={setSelectInvoice}
              selectionModeEnabled={sendInvoicesType?.length !== 0}
              onShareInvoice={(invoiceItem: Invoice) =>
                handleShareInvoice(invoiceItem)
              }
            />
          ))
        )}
        <div ref={lastItemRef} className="invoice-last-item" />
        {!isEndOfList && <SpinnerLoader />}
        {isEndOfList && <EndListView />}
      </div>
      {selectedInvoiceIds?.length > 0 && (
        <div className="continue-bottom-button">
          <CommonButton
            text="View Selected Invoices"
            onPress={onContinuePress}
          />
        </div>
      )}
    </>
  );
};
