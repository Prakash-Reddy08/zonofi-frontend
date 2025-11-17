/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import './products-screen.scss';
import { ScreenWrapper } from '../layout';
import {
  NetworkStatus,
  ProductList,
  usePaginatedList,
} from '@zonofi/seller-hub';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { getCartByCustomer, useAppSelector } from '@zonofi/zono-money-store';

export const FieldOpsProductsScreen: React.FC = () => {
  // const customersCart = useAppSelector((state) =>
  //   getCartByCustomer(state, '6809325c-cb40-4e8b-8ff4-679147573b67')
  // );

  // console.log('customersCart: ', customersCart);
  const {
    data: productsData,
    pageNo,
    lastItemRef,
    onScroll,
    isEndOfList,
  } = usePaginatedList<any>({
    fetchDataApiCall: () => {},
    apiResponseData: null,
    isLoading: null,
    uniqueKey: 'id',
    dependencies: [],
    isError: null,
    paginationMeta: {
      startRecord: 0,
      endRecord: 0,
      totalCount: 0,
    },
  });
  return (
    <ScreenWrapper
      headerProps={{
        title: 'Products',
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
          {
            icon: <DownloadIcon color="#ffffff" />,
            onPress: () => {},
          },
        ],
      }}
      disableScroll
    >
      <div className="field-ops-products-screen">
        <ProductList
          data={[]}
          lastItemRef={lastItemRef}
          onScroll={onScroll}
          variant={undefined}
          total={0}
          searchKey={''}
          onAddProductPress={() => {}}
          onProductRemoveAndUpdate={(item, type) => {}}
          onReplaceProductPress={() => {}}
          isLoading={false}
          setShowFilter={() => {}}
          showFilter={false}
          isEndOfList={isEndOfList}
          segments={[]}
          categories={null}
          updateSelectedCategories={() => {}}
          updateSelectedSegments={() => {}}
        />
      </div>
    </ScreenWrapper>
  );
};
