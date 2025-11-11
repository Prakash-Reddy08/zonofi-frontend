import React from 'react';
import { globalStyles } from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';
import _ from 'lodash';

interface ProductSearchFooterProps {
  selectedIds: number[];
  setSelectedIds: (va: string[]) => void;
  searchAddProducts: () => void;
  assignedProductIds: string[];
  isMappingLoading: boolean;
  selectedAllProducts?: boolean;
  onClearSelection?: (status: boolean) => void;
}

export const ProductSearchFooter: React.FC<ProductSearchFooterProps> = ({
  selectedIds,
  setSelectedIds,
  searchAddProducts,
  isMappingLoading,
  assignedProductIds,
  selectedAllProducts,
  onClearSelection,
}) => {
  const isContinueDisabled = _.isEmpty(selectedIds) && !selectedAllProducts;
  const newProductIds = selectedIds?.filter(
    (id) => !assignedProductIds?.includes(id?.toString())
  );
  return (
    <div className="search-select-customer-drawer-footer">
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
        }}
      >
        <GetString
          text={`${
            selectedAllProducts ? 'All' : newProductIds?.length
          } Products Selected`}
          fontColor="#fff"
          fontSize="12px"
        />
        {selectedIds?.length > 0 || selectedAllProducts ? (
          <div
            onClick={() => {
              setSelectedIds([]);
              onClearSelection && onClearSelection(true);
            }}
            style={{ cursor: 'ponter', ...globalStyles.mL16 }}
          >
            <GetString
              text={'Clear Selection'}
              fontColor="#DD360C"
              fontSize="14px"
              fontStyle="regular"
              style={{
                cursor: 'pointer',
              }}
            />
          </div>
        ) : null}
      </div>
      <DualButton
        primary={{
          text: 'Add to campaign',
          onClick: () => {
            searchAddProducts();
          },
          disabled: isMappingLoading || isContinueDisabled ? true : false,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isMappingLoading,
          loadingText: 'Mapping Products...',
          showArrow: true,
        }}
      />
    </div>
  );
};
