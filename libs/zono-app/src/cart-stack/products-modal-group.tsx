import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react';
import { ProductsModalRef, SmartFilterRef } from '../types';
import { ProductSearchWithImageModal } from '../modals';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ProductsScreenSearchFilterModal } from './products-screen-search-modal';
import { ProductsScreenFilterModal } from './products-screen-filter-modal';
import { FullScreenModalWrapperHandle } from '../common';

interface ProductsModalGroupProps {}

export const ProductsModalGroup = forwardRef(
  (props: ProductsModalGroupProps, ref: Ref<ProductsModalRef>) => {
    const searchRef = useRef<FullScreenModalWrapperHandle>(null);
    const imageSearchRef = useRef<BottomSheetModal>(null);
    const filterRef = useRef<SmartFilterRef>(null);

    const handlePresentSearchModalPress = React.useCallback(() => {
      searchRef?.current?.present();
    }, []);

    useImperativeHandle(ref, () => ({
      showFilterModal: () => filterRef.current?.openFilterModal(),
      showImageSearchModal: () => imageSearchRef.current?.present(),
      showSearchModal: () => searchRef.current?.present(),
      openAppliedFilter: (filter) => filterRef.current?.setFilterPage(filter),
    }));

    return (
      <>
        <ProductsScreenFilterModal ref={filterRef} />
        <ProductsScreenSearchFilterModal
          ref={searchRef}
          isShowInitialData={true}
        />
        <ProductSearchWithImageModal
          ref={imageSearchRef}
          onCloseHandler={handlePresentSearchModalPress}
        />
      </>
    );
  },
);
