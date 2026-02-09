import { ColumnConfig } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { useTallyTaxMappingView } from './use-tally-tax-mapping-view';
import './tally-tax-mapping-view.scss';
import { ZoButton } from '@zonofi/zo-components';
interface TallyTaxMappingViewProps {
  mappedTaxRates: Record<string, string>;
  setMappedTaxRates: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
}
export const TallyTaxMappingView: React.FC<TallyTaxMappingViewProps> = ({
  mappedTaxRates,
  setMappedTaxRates,
}) => {
  const { tableData, columns } = useTallyTaxMappingView({
    mappedTaxRates,
    setMappedTaxRates,
  });
  return (
    <>
      <div className="tally-tax-mapping-info primary-font-regular seller-font-size-regular">
        <img src={SHARED_SVGS.Info} alt="" />
        Link your taxes rates with Tally tax ledgers to ensure sales orders are
        created correctly in Tally.
      </div>
      <AllInclusiveTable
        columns={columns}
        data={tableData || []}
        wrapperClassName="tally-tax-mapping-table"
      />
      <ZoButton
        label={'Add Tax'}
        startIcon={<img src={SHARED_SVGS.IconPlus} alt="" />}
        onClick={() => {
          setMappedTaxRates((prev) => {
            return {
              ...prev,
              '': '',
            };
          });
        }}
        size="small"
        style={{
          width: 'max-content',
        }}
      />
    </>
  );
};
