import React from 'react';
import { globalStyles } from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';
import _ from 'lodash';

interface ProductSearchFooterProps {
  selectedIds: number[];
  searchAddProducts: () => void;
  assignedProductIds: string[];
  isMappingLoading: boolean;
}

export const ProductSearchFooter: React.FC<ProductSearchFooterProps> = ({
  selectedIds,
  searchAddProducts,
  isMappingLoading,
  assignedProductIds
}) => {
  const isContinueDisabled =
    _.isEmpty(selectedIds);
    const newProductIds = selectedIds?.filter(
      (id) => !assignedProductIds?.includes(id?.toString())
    );  
  return (
    <div className="search-select-customer-drawer-footer">
      <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
        <GetString
          text={
            `${newProductIds?.length} Products Selected`
          }
          fontColor="#fff"
          fontSize="12px"
        />
      </div>
      <DualButton
        primary={{
          text: 'Add to Selected List',
          onClick: () => {
            searchAddProducts();
          },
          disabled: isMappingLoading || isContinueDisabled ? true : false,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isMappingLoading,
          loadingText: 'Mapping Products...'
        }}
        showArrow={true}
      />
    </div>
  );
};
