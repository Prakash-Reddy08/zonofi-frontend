import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import './section.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllCfaConfig } from '../configs/all-cfa';
import {
  AllInclusiveTable,
  Avatar,
  RowData,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { orderData } from '../dummyData';

type Row = Omit<RowData, 'original'> & {
  original: {
    id: string;
    name: string;
    product: number;
    order: number;
  };
};

const TableSection = () => {
  const { theme } = useContext(ThemeContext);
  const columns = useReactTableCell(
    AllCfaConfig,
    () => {},
    '',
    () => {},
    SHARED_SVGS.SortIcon
  );

  const getTableData = (orderItems) => {
    return orderItems.map((item) => ({
      skuCode:<Link to="/">{ item.skuCode}</Link>,
      productTitle: item.productTitle,
      ordQty: item.ordQty,
      orderFree: `${item.orderFree}%`,
      ordAmt: `₹${item.ordAmt}`,
    }));
  };

  const groupedData = orderData.map((item, index) => ({
    id: index,
    name:item.rowData.title,
    product: item.rowData.product,
    order:item.rowData.order,
    subRows: getTableData(item.subRowData),
  }));
  const getRowUi = (rowData: { row: Row }) => {
    const {
      original: { name, product, order },
    } = rowData.row;
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '10px 32px',
          gap: '8px',
          backgroundColor: '#DCDFE4',
        }}
      >
        <Avatar cfa={true} size={24} title={rowData.row?.original?.name} />
        <span
          style={{
            ...theme.fontConfig.semiBold,
            color: '#414854',
            fontSize: '14px',
          }}
        >
          {`${name} | ${product} Products from ${order} Orders`}
        </span>
      </div>
    );
  };
  return (
    <div className="table-section">
      <div style={{ padding: '0px 16px', overflow: 'hidden' }}>
        <CustomHeader
          left={['heading']}
          right={['search', 'columns', 'filter', 'break', 'pagination']}
          filter={{}}
          heading={{ text: 'All CFA’s' }}
          pagination={{
            startRecord: 0,
            endRecord: 10,
            totalRecords: 20,
            setPageNo: () => {},
            pageNo: 1,
            lastPage: 2,
            setPageSize: () => {},
            pageSize: 20,
          }}
          search={{
            placeholderText: 'Search',
          }}
        />
      </div>
      <AppliedSmartFilterView />
      <div style={{ zIndex: -1, height: '100vh', overflow: 'auto' }}>
        <AllInclusiveTable
          columns={columns}
          data={groupedData || []}
          wrapperClassName={'fixActionColumn'}
          isExpandable={true}
          colSpan={columns.length}
          ExpandableComponent={(row) => {
            return getRowUi(row);
          }}
          tableContainerStyles={{
            marginLeft: 0,
            width: '100%',
          }}
        />
      </div>
    </div>
  );
};

export default TableSection;
