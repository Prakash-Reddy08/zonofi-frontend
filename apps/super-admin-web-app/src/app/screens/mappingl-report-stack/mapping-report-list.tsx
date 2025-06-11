import {
  MappingReportWorkspace,
  ColumnConfig,
  ColumnKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import React from 'react';
import { AllInclusiveTable } from '@zonofi/shared';

interface MappingReportList {
  userList: MappingReportWorkspace[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const MappingReportList: React.FC<MappingReportList> = ({
  userList,
  columnConfig,
}) => {
  const getRowCellDataMap = (userList: MappingReportWorkspace[]) => {
    return userList.map((item: MappingReportWorkspace) => ({
      sellername: item?.sellername || '-',
      sellercode: item?.sellercode || '-',
      buyercode: item?.buyercode || '-',
      buyername: item?.buyername || '-',
      importsource: item?.importsource || '-',
      uploadedproductname: (
        <div style={{ fontWeight: '600' }}>
          {item?.uploadedproductname || '-'}
        </div>
      ),
      uploadedproductqty: item?.uploadedproductqty || '-',
      mappedproductname: (
        <div style={{ fontWeight: '600' }}>
          {item?.mappedproductname || '-'}
        </div>
      ),
      mappedproductqty: item?.mappedproductqty || '-',
      skucode: item?.skucode || '-',
      packing: item?.packing || '-',
      mappingstatus: item?.mappingstatus || '-',
      errormessage: item?.errormessage || '-',
      orderstatus: item?.orderstatus?.replace(/_/g, ' ') || '-',
      orderid: item?.orderid || '-',
      ordernumber: item?.ordernumber || '-',
      uuid: item?.uuid || '-',
      mappingendtime: item?.mappingendtime
        ? moment(item.mappingendtime).format('DD-MM-YYYY HH:mm:ss')
        : '-',
      mappingstarttime: item?.mappingstarttime
        ? moment(item.mappingstarttime).format('DD-MM-YYYY HH:mm:ss')
        : '-',
    }));
  };

  const columns = useReactTableCell(columnConfig);

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(userList ?? [])}
    />
  );
};
