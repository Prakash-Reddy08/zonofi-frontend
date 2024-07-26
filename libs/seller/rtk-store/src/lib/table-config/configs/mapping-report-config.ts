import { ColumnConfig, MappingReportColumnKey } from '../model';

export const mappingReportConfig: Record<MappingReportColumnKey, ColumnConfig> =
  {
    sellername: {
      name: 'SellerName',
    },
    sellercode: {
      name: 'sellerCode',
    },
    buyercode: {
      name: 'BuyerCode',
    },
    buyername: {
      name: 'BuyerName',
    },
    importsource:{
      name:"ImportSource"
    },
    uploadedproductname: {
      name: 'UploadedProductName',
    },
    uploadedproductqty: {
      name: 'UploadedProductQty',
    },
    mappedproductname: {
      name: 'MappedProductName',
    },
    mappedproductqty: {
      name: 'MappedProductQty',
    },
    skucode: {
      name: 'SkuCode',
    },
    packing: {
      name: 'Packing',
    },
    mappingstatus: {
      name: 'MappingStatus',
    },
    errormessage: {
      name: 'ErrorMessage',
    },
    orderstatus: {
      name: 'orderstatus',
    },
    orderid: {
      name: 'OrderId',
    },
    ordernumber: {
      name: 'OrderNumber',
    },
    uuid: {
      name: 'UUID',
    },
    mappingendtime: {
      name: 'MappingEndTime',
    },
    mappingstarttime: {
      name: 'MappingStartTime',
    },
  };
