import React, { useContext } from 'react';
import './section.scss';
import {
  UseTableConfigSelector,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  TexWithTruncate,
} from '@zonofi/shared';
import { CustomerCfaReport } from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';

interface TableSectionProps {
  reportsData: CustomerCfaReport[];
  setSortBy: React.Dispatch<React.SetStateAction<string>>;
  sortDirection: string;
  setSortDirection: React.Dispatch<React.SetStateAction<string>>

}

const TableSection: React.FC<TableSectionProps> = ({
  reportsData,
  setSortBy,
  sortDirection,
  setSortDirection
}) => {
  const { theme } = useContext(ThemeContext);
  const columnConfig = UseTableConfigSelector('Reports');
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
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
      customerName: (
        <TexWithTruncate title={item?.customerfirmname} truncateValue={20} />
      ),
      cfa: <TexWithTruncate title={item?.cfaname} truncateValue={20} />,
      tags: getTag(item?.slot),
      skuCode: (
        <div
          style={{
            color: '#33A7E8',
            ...theme.fontConfig.regular,
            textDecoration: 'underline',
          }}
        >
          {item?.sku}
        </div>
      ),
      productTitle: (
        <TexWithTruncate title={item?.productname} truncateValue={20} />
      ),
      orderDate: item?.orderdate
        ? moment(item?.orderdate).format('Do MMM, YYYY')
        : '-',
      orderQty: getString(item?.totalorders),
      orderFree: `0%`,
      orderAmt: getString(getFormattedAmount(Number(item?.totalvalue) / 100)),
    }));
  };

  return (
    <AllInclusiveTable
      columns={columns}
      data={getTableData(reportsData ?? [])}
      wrapperClassName={'fixActionColumn'}
    />
  );
};

export default TableSection;
