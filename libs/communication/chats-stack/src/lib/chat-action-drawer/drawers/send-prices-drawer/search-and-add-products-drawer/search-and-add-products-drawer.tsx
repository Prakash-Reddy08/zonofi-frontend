import { DrawerWrapperNew } from '@zonofi/zo-components';
import React, { useContext, useState,useMemo } from 'react';
import {
  PriceListItemForPayload,
  useChatActionSendPriceList,
} from '../../../../data-hooks';
import { Checkbox } from '@mui/material';
import SendPriceListTable from '../components/send-price-list-table';
import './search-and-add-products-drawer.scss';
import { AdditionalSettingsModal } from '../components/additional-settings-modal';
import SearchAndAddProductsDrawerFooter from './search-and-add-products-drawer-footer';
import SearchAndAddProductsDrawerHeader from './search-and-add-products-drawer-header';
import SearchAndProductsDrawerTableHeader from './search-and-add-products-drawer-table-header';
import SearchAndAddProductsDrawerTable from './search-and-add-products-drawer-table';
import {
  getWorkspaceId,
  useAppSelector,
  useGetCfaProductsListMutation,
} from '@zonofi/seller-rtk-store';

interface SearchAndAddProductsDrawerProps {
  open: boolean;
  onClose: () => void;
  addedPriceListItems: PriceListItemForPayload[];
  setAddedPriceListItems: React.Dispatch<
    React.SetStateAction<PriceListItemForPayload[]>
  >;
}

interface Category {
  categoryName: string;
  categoryCode: string;
  categoryId: string;
}

export const SearchAndAddProductsDrawer: React.FC<
  SearchAndAddProductsDrawerProps
> = ({ onClose, open, addedPriceListItems, setAddedPriceListItems }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [filterDropDown, setFilterDropDown] = useState<any[]>([]);
  console.log(filterDropDown, 'return the filterDropDown');
  const {
    currentStep,
    setCurrentStep,
    searchAndAddProductsDrawerOpen,
    setSearchAndAddProductsDrawerOpen,
    expiryDate,
    setExpiryDate,
    notes,
    setNotes,
    isAdditionalSettingsModalOpen,
    setIsAdditionalSettingsModalOpen,
    selectedOption,
    setSelectedOption,
    isGlobal,
    setIsGlobal,
    theme,
    actionDrawer,
    currentChannel,
    searchPriceListAPI,
    searchPriceListAPIResponse,
    onCloseActionDrawer,
    onSendPriceList,
  } = useChatActionSendPriceList();

  const [getProductsListAPI, getProductsListResponse] =
    useGetCfaProductsListMutation();

  const [selectedCategoryCodes, setSelectedCategoryCodes] = React.useState<
    Category[]
  >([]);

  const workspaceId = useAppSelector(getWorkspaceId);
  const { customerId } = currentChannel || {};
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(searchQuery);

  const categoryList = useMemo(() => {
    return selectedCategoryCodes.map((each) => each?.categoryCode);
  }, [selectedCategoryCodes]);

  const commonPayload = {
    workspaceId: workspaceId,
    params: {
      pageNo: 1,
    },
    body: {
      searchKey: searchQuery,
      customerId: customerId || '',
      sortDirection: 'ASC',
      includeCategoryCodesList: true,
      includeCfas: true,
      includeDivisions: true,
      categoryCodes: categoryList,
    },
  };

  const handleSearch = () => {
    getProductsListAPI(commonPayload);
  };

  React.useEffect(() => {
    if (categoryList.length === 0 && getProductsListResponse.isSuccess) {
      const filterDrownRes = getProductsListResponse?.data?.categoryCodes
      setFilterDropDown(filterDrownRes);
    }
  }, [getProductsListResponse]);

  // React.useEffect(() => {
  //   handleSearch();
  // }, [searchQuery]);

  // Debouncing logic for the search query
  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery) {
        setDebouncedSearchQuery(searchQuery); 
        handleSearch(); 
      }
    }, 300); 
  
    return () => clearTimeout(timeoutId); 
  }, [searchQuery]);
  
  // React.useEffect(() => {
  //   handleSearch();
  //   console.log('return the handleSearch');
  // }, []);

  return (
    <DrawerWrapperNew width="45%" onClose={onClose} open={open}>
      <div
        className="chat-drawer-main"
        style={{ overflow: 'hidden', backgroundColor: '#ecf0f4' }}
      >
        <SearchAndAddProductsDrawerHeader
          onCloseActionDrawer={onClose}
          setSearchAndAddProductsDrawerOpen={setSearchAndAddProductsDrawerOpen}
        />
        <div
          className="contents"
          style={{
            padding: '16px 24px 0px 24px',
            margin: '0px',
            background: 'white',
          }}
        >
          <SearchAndProductsDrawerTableHeader
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            getProductsListAPIResponseData={getProductsListResponse.data}
            setSelectedCategoryCodes={setSelectedCategoryCodes}
            handleSearch={handleSearch}
            selectedCategoryCodes={selectedCategoryCodes}
            filterDropDown={filterDropDown}
          />

          <SearchAndAddProductsDrawerTable
            selectedProducts={selectedProducts}
            setSelectedProducts={setSelectedProducts}
            addedPriceListItems={addedPriceListItems}
            setAddedPriceListItems={setAddedPriceListItems}
            getProductsListAPIResponseIsLoading={
              getProductsListResponse.isLoading
            }
            getProductsListAPIResponseData={getProductsListResponse.data}
          />

          <SearchAndAddProductsDrawerFooter
            numberOfSelectedProducts={selectedProducts?.length}
            onContinue={() => {
              const itemsToAdd: PriceListItemForPayload[] =
                selectedProducts.map((productId) => {
                  const product = getProductsListResponse.data?.products.find(
                    (item) =>
                      item.productVariants[0].id.toString() === productId
                  );
                  const price = (product?.productVariants[0]?.price || 0) / 100;
                  return {
                    name: product?.productVariants[0]?.name || '',
                    productVariantId:
                      Number(product?.productVariants[0]?.id) || 0,
                    ptr: price,
                    newPrice: price,
                    pts: price,
                    cfas: [],
                    sku: product?.productVariants[0]?.sku || '',
                    isModified: false,
                  };
                });
              setAddedPriceListItems((prev) => [...itemsToAdd, ...prev]);
              setSelectedProducts([]);
              onClose();
            }}
          />
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
