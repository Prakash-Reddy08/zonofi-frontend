import React, { useContext } from 'react';
import './section.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllCfaConfig } from '../configs/all-cfa';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import {
  CustomerCfaReport,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';

interface TableSectionProps {
  reportsData: CustomerCfaReport[];
}

const TableSection: React.FC<TableSectionProps> = ({ reportsData }) => {
  const { theme } = useContext(ThemeContext);
  const columns = useReactTableCell(
    AllCfaConfig,
    () => {},
    '',
    () => {},
    SHARED_SVGS.SortIcon,
    ''
  );

  const getString = (text: string, fontSize?: string) => {
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: fontSize ?? '14px',
          color: '#1D1D22',
        }}
      >
        {text}
      </span>
    );
  };

  const getTag = (tag: string) => {
    const tagName = tag === '12am to 1pm' ? 'Morning' : 'Evening';
    return (
      <div
        style={{
          display: 'flex',
          gap: '4px',
          backgroundColor: tagName === 'Morning' ? '#FFE1D9' : '#E5F9B3',
          borderRadius: '4px',
          padding: '2px 6px',
          alignItems: 'center',
        }}
      >
        <CustomSvg svg={SHARED_SVGS.TagIcon} colors={{ fill: '#414854' }} />
        {getString(tagName, '12px')}
      </div>
    );
  };

  const getTableData = (data: CustomerCfaReport[]) => {
    return data?.map((item) => ({
      cfa: getString(item?.sellerworkspacename),
      tags: getTag(item?.slot),
      skuCode: getString(item?.sku),
      cfaName: getString(item?.customername),
      productTitle: getString(item?.productname),
      ordQty: getString(item?.totalorders),
      orderFree: `0%`,
      ordAmt: getString(getFormattedAmount(Number(item?.totalvalue) / 100)),
    }));
  };

  return (
    <div className="table-section">
      <AllInclusiveTable
        columns={columns}
        data={getTableData(reportsData ?? [])}
        wrapperClassName={'fixActionColumn'}
      />
    </div>
  );
};

export default TableSection;
