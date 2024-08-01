import { ColumnConfig, MappingReportColumnKey } from '../model';

export const mappingReportConfig: Record<MappingReportColumnKey, ColumnConfig> =
  {
    sellername: {
      name: 'Seller Name',
    },
    sellercode: {
      name: 'Seller Code',
    },
    buyercode: {
      name: 'Buyer Code',
    },
    buyername: {
      name: 'Buyer Name',
    },
    importsource:{
      name:"Import Source"
    },
    uploadedproductname: {
      name: 'Uploaded Product',
    },
    mappedproductname: {
      name: 'Mapped Product',
    },
    uploadedproductqty: {
      name: 'Uploaded Product Qty',
    },
  
    mappedproductqty: {
      name: 'Mapped Product Qty',
    },
    skucode: {
      name: 'Sku Code',
    },
    packing: {
      name: 'Packing',
    },
    mappingstatus: {
      name: 'Mapping Status',
    },
    errormessage: {
      name: 'Error Message',
    },
    orderstatus: {
      name: 'Order Status',
    },
    orderid: {
      name: 'Order Id',
    },
    ordernumber: {
      name: 'Order Number',
    },
    uuid: {
      name: 'UUID',
    },
    mappingendtime: {
      name: 'Mapping End Time',
    },
    mappingstarttime: {
      name: 'Mapping Start Time',
    },
  };
