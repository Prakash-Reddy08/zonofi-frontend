import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetAllInvoiceMutation,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import {
  AnimatedPicker,
  colors,
  globalStyles,
  InvoiceNumbers,
  OrderNumbers,
  Switch,
  Text,
  UploadDispatchFrom,
} from '@zonofi/zono-app';
import moment from 'moment';
import React from 'react';
import { View } from 'react-native';
import { Container } from './container';
interface Action {
  title?: string;
  labelType: string;
  valueType: string;
  list: (OrderNumbers | InvoiceNumbers)[];
  key: keyof UploadDispatchFrom;
  label?: string;
}
interface Props {
  uploadForm: UploadDispatchFrom;
  onUpdateForm: (params: Partial<UploadDispatchFrom>) => void;
}
export const DispatchReferenceEditSection: React.FC<Props> = ({
  uploadForm,
  onUpdateForm,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [isVisible, setIsVisible] = React.useState(false);

  const [fetchInvoicesList, invoiceListRes] = useGetAllInvoiceMutation();
  const [fetchOrdersList, ordersListRes] = useListOrdersMutation();
  const [invoicelist, setInvoiceList] = React.useState<InvoiceNumbers[]>([]);
  const [orderList, setOrderList] = React.useState<OrderNumbers[]>([]);
  const actions: Action[] = [
    {
      title: 'Please select the order number & invoice number for the dispatch',
      labelType: 'refOrderNumber',
      valueType: 'orderId',
      list: orderList,
      key: 'orderIds',
      label: 'Select Order',
    },
    {
      labelType: 'docNumber',
      valueType: 'id',
      list: invoicelist,
      key: 'invoiceIds',
      label: 'Select Invoice',
    },
  ];

  React.useEffect(() => {
    fetchInvoicesList({
      workspaceId,
      inviteId: selectedPrincipal?.inviteId || '',
    });

    fetchOrdersList({
      params: { workspaceId },
      body: {
        workspaceId,
        customerId: '',
        pageNo: 1,
        pageSize: 20,
        skip: 1,
        sortBy: 'orderPlacedAt',
        sortDirection: 'DESC',
        startDate: moment().subtract(1, 'year').startOf('year').format(),
        endDate: moment().endOf('day').format(),
        searchKeyword: '',
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        includeStatus: true,
        includeCFA: true,
        includeDivision: true,
        filterModel: {
          headDivisionIds: [],
          divisionIds: [],
          cfaIds: [],
          status: ['Approved', 'Billed', 'WaitingForCNF', 'APPROVED BY CFA'],
          customerIds: selectedPrincipal?.inviteId
            ? [selectedPrincipal.inviteId]
            : [],
        },
      },
    });
  }, [workspaceId]);

  React.useEffect(() => {
    if (ordersListRes.isSuccess) {
      setOrderList([
        {
          refOrderNumber: 'Select Order',
          orderId: 0,
          orderValue: '',
          orderDate: '',
        },

        ...(ordersListRes.data?.order?.map((item) => {
          return {
            refOrderNumber: item?.orderMetaData?.refOrderNumber || '',
            orderId: item?.id,
            orderDate: item?.documentDate,
            orderValue: item?.totalWithTax,
          };
        }) || []),
      ]);
    }
  }, [ordersListRes]);

  React.useEffect(() => {
    if (invoiceListRes.isSuccess) {
      setInvoiceList([
        {
          docNumber: 'Select Invoice',
          amount: -1,
          invoiceDate: '',
          id: '0',
        },
        ...(invoiceListRes.data.invoices.map((item) => ({
          docNumber: item.docNumber,
          amount: item.invoiceAmount,
          invoiceDate: moment(item.invoiceDate).format('DD/MM/YYYY'),
          id: item.id,
        })) || []),
      ]);
    }
  }, [invoiceListRes]);

  const onSelect = React.useCallback(
    (key: keyof UploadDispatchFrom, id: string) => {
      if (!id) return;
      onUpdateForm({
        [key]: [id],
      });
    },
    [onUpdateForm]
  );
  return (
    <Container>
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
        <Switch
          value={isVisible}
          onValueChange={() => {
            setIsVisible((prev) => !prev);
          }}
          defaultStyles={{
            headColor: colors['lightTheme'].dimGray,
            bgColor: colors['lightTheme'].snowColor,
          }}
          activeStyles={{
            headColor: colors['lightTheme'].white,
            bgColor: colors['lightTheme'].limeGreen,
          }}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].black,
            },
          ]}
        >
          Reference
        </Text>
      </View>
      {isVisible &&
        actions.map((input, key) => (
          <View style={[globalStyles.gap12]}>
            {!!input.title && (
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].phantomBlack },
                ]}
              >
                {input.title}
              </Text>
            )}
            <AnimatedPicker
              dataList={input.list}
              label={` ${input?.label} `}
              labelType={input.labelType}
              valueType={input.valueType}
              selectedValue={(uploadForm[input.key] as Array<string>)?.[0]}
              onValueChange={(id: string) => {
                onSelect(input.key, id);
              }}
            />
          </View>
        ))}
    </Container>
  );
};
