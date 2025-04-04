import React from 'react';
import { ListErpUploadsStatus } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { useContext, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { orderUploadBatchDetailsConfig } from '../order-upload-batch-details-table-config';

const ordersData = [
  {
    SNo: 1,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Hero Motors Ltd',
    ContactPerson: 'Arshpreet Chatta',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹202',
    OrderSavings: '₹0',
    Tags: '-',
  },
  {
    SNo: 2,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Jubilant Life Sciences Ltd',
    ContactPerson: 'Ajeet Khosla',
    Status: 'Waiting for Approval',
    SKUCount: 4,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 3,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Nestlé India Limited',
    ContactPerson: 'Sumit Swaroop',
    Status: 'Waiting for Approval',
    SKUCount: 10,
    NetOrderValue: '₹202',
    OrderSavings: '₹202',
    Tags: '-',
  },
  {
    SNo: 4,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Tata Consumer Products Ltd',
    ContactPerson: 'Charun Hunasyal',
    Status: 'Waiting for Approval',
    SKUCount: 12,
    NetOrderValue: '₹202',
    OrderSavings: '₹202',
    Tags: '-',
  },
  {
    SNo: 5,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Escorts Limited',
    ContactPerson: 'Inika Yadav',
    Status: 'Waiting for Approval',
    SKUCount: 14,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 6,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Jindal Stainless Ltd',
    ContactPerson: 'Ekaraj Verma',
    Status: 'Waiting for Approval',
    SKUCount: 15,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹7',
    Tags: '-',
  },
  {
    SNo: 7,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Durables India Pvt Ltd',
    ContactPerson: 'Samesh Dronamraju',
    Status: 'Waiting for Approval',
    SKUCount: 16,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹7',
    Tags: '-',
  },
  {
    SNo: 8,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Heinz India Pvt Ltd',
    ContactPerson: 'Harnoor Mukkamala',
    Status: 'Waiting for Approval',
    SKUCount: 17,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹8.72',
    Tags: '-',
  },
  {
    SNo: 9,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Tata Steel Limited',
    ContactPerson: 'Abhir Kashyap',
    Status: 'Waiting for Approval',
    SKUCount: 9,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹18.72',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
  {
    SNo: 10,
    OrderNo: 'VSRINC-2228',
    OrderedDate: '10/12/2024 18:27:08',
    CustomerName: 'Vikas Ecotech Ltd',
    ContactPerson: 'Shreya Mane',
    Status: 'Waiting for Approval',
    SKUCount: 1,
    NetOrderValue: '₹76,018.72',
    OrderSavings: '₹76',
    Tags: '-',
  },
];
export const useErpOrderUploadBatchDetails = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  //get batchId from query params
  const [params] = useSearchParams();
  const batchId = params.get('batchId');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const columns = useReactTableCell(orderUploadBatchDetailsConfig);
  const onSetPageNo = (pageNumber: number) => {
    setPageNo(pageNumber);
  };
  const onSetPageSize = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COLUMN MAPPING NOT FOUND
          </span>
        );
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COLUMN MAPPING FOUND
          </span>
        );
      case ListErpUploadsStatus.PREPARING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            PREPARING
          </span>
        );
      case ListErpUploadsStatus.CONFIRMED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            CONFIRMED
          </span>
        );
      case ListErpUploadsStatus.PROCESSING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.READY_TO_PROCESS:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            READY TO PROCESS
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COMPLETED
          </span>
        );
      case ListErpUploadsStatus.FAILED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            FAILED
          </span>
        );
      default:
        return <>-</>;
    }
  };
  const onClickBack = () => {
    navigate(-1);
  };

  const getColumnData = () => {
    return ordersData.map((item) => {
      return {
        sNo: item.SNo,
        orderedDate: item.OrderedDate,
        orderNo: {
          title: item?.OrderNo ?? '<Not Available>',
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: {
          companyName: item?.ContactPerson || item?.CustomerName || '-',
          profilePic: '',
          name: item?.CustomerName || '-',
          status: '',
          onClick: () => {},
          textOverflowLimit: 25,
        },
        status: getStatusTag(ListErpUploadsStatus.COMPLETED),
        skuCount: item.SKUCount,
        netOrderValue: item.NetOrderValue,
        orderSavings: item.OrderSavings,
        tags: item.Tags,
      };
    });
  };
  return {
    onClickBack,
    getStatusTag,
    pageNo,
    pageSize,
    onSetPageNo,
    onSetPageSize,
    columns,
    getColumnData,
  };
};
