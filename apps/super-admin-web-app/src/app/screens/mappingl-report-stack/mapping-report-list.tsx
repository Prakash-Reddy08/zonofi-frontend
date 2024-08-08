import {
  MappingReportWorkspace,
  ColumnConfig,
  ColumnKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React from 'react';
import {
  AllInclusiveTable,
  
} from '@zonofi/shared';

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
      sellername: item?.sellername || "-",
      sellercode:item?.sellercode || "-",
      buyercode:item?.buyercode || "-",
      buyername:item?.buyername || "-",
      importsource:item?.importsource || "-",
      uploadedproductname:<div style={{'fontWeight':'600'}}>{item?.uploadedproductname || "-"}</div> ,
      uploadedproductqty:item?.uploadedproductqty || "-",
      mappedproductname:<div style={{'fontWeight':'600'}}>{item?.mappedproductname|| "-"}</div> ,
      mappedproductqty: item?.mappedproductqty || "-",
      skucode: item?.skucode || "-",
      packing:item?.packing || "-",
      mappingstatus: item?.mappingstatus || "-",
      errormessage: item?.errormessage || "-",
      orderstatus: item?.orderstatus || "-",
      orderid:item?.orderid || "-",
      ordernumber: item?.ordernumber || "-",
      uuid:item?.uuid || "-",
      mappingendtime: item?.mappingendtime || "-",
      mappingstarttime:item?.mappingstarttime || "-"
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
