import { getFormattedAmount } from '@zonofi/common';
import {
  getChatActionDrawer,
  getWorkspaceId,
  OrderStatusEnum,
  useAppSelector,
  useGetAllInvoiceMutation,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useState } from 'react';

const useReference = () => {
  const [fetchInvoice, invoiceResponse] = useGetAllInvoiceMutation();
  const [fetchOrders, fetchOrdersResponse] = useListOrdersMutation();
  const [orderOption, setOrderOption] = useState<
    {
      id: number;
      name: string | undefined;
      date: string;
      orderValue: string;
    }[]
  >([]);
  const [invoiceOption, setInvoiceOption] = useState<
    {
      id: string;
      name: string;
      date: string;
      orderValue: string;
    }[]
  >([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const getInvoice = () => {
    fetchInvoice({
      workspaceId: workspaceId,
    });
  };

  const getOrder = () => {
    fetchOrders({
      params: {
        workspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        customerId: '',
        pageNo: 1,
        pageSize: 20,
        searchKeyword: '',
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        includeStatus: true,
        includeCFA: true,
        includeDivision: true,
        skip: 1,
        sortBy: 'orderPlacedAt',
        sortDirection: 'DESC',
        startDate: moment()
          .subtract(1, 'year')
          .startOf('year')
          .format()
          .toString(),
        endDate: moment().endOf('day').format().toString(),
        filterModel: {
          headDivisionIds: [],
          divisionIds: [],
          cfaIds: [],
          status: [
            OrderStatusEnum.APPROVED,
            OrderStatusEnum.CONFIRMED,
            OrderStatusEnum.WAITING_FOR_CONFIRMATION,
            OrderStatusEnum.APPROVED_BY_CFA,
          ],
          customerIds: [actionDrawer?.customerId || ''],
        },
      },
    });
  };

  useEffect(() => {
    if (fetchOrdersResponse.isSuccess) {
      const option = fetchOrdersResponse.data.order.map((item) => ({
        id: item.id,
        name: item.orderMetaData.refOrderNumber,
        date: moment(item.documentDate).format('DD/MM/YYYY').toString(),
        orderValue: getFormattedAmount(parseInt(item.subTotalWithTaxAmount)),
      }));

      setOrderOption(option);
    }
  }, [fetchOrdersResponse]);

  useEffect(() => {
    if (invoiceResponse.isSuccess) {
      const option = invoiceResponse.data.invoices.map((invoice) => ({
        id: invoice.id,
        name: invoice.refOrderNumber[0],
        date: moment(invoice.invoiceDate).format('DD/MM/YYYY'),
        orderValue: getFormattedAmount(invoice.invoiceAmount),
      }));

      console.log("🚀 ~ useEffect ~ option:", option)
      setInvoiceOption(option);
    }
  }, [invoiceResponse]);

  return {
    getInvoice,
    getOrder,
    invoiceResponse,
    fetchOrdersResponse,
    orderOption,
    invoiceOption
  };
};

export default useReference;
