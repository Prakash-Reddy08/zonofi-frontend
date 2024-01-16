import React, { useContext, useMemo, useState, useEffect } from 'react';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { WrapperChartComponent } from './WrapperComponent';
import {
  ListInputItemOptions,
  LoadingSpinner,
  StringInputItemOptions,
  ThemeContext,
  getSelectedFilterIds,
  getSelectedFilterValues,
} from '@zonofi/shared';
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';
import { SelectDateRange } from './DistributorReturnsChart';
import {
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGenerateOtifAbsoluteOrdersReportMutation,
  getWorkspace,
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getSelectedPrincipalAccount,
  getCompanyCodeMap,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { View } from 'react-native';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { getCalculatedAmount, getCalculatedValue } from '@zonofi/shared';

interface Data {
  name: string;
  pv: number;
  value: string;
}

const colors = ['#4481B4', '#ADD219', '#5156D2', '#75E0A3'];

let ctx;

const measureText12SegoeUI = (text) => {
  if (!ctx) {
    ctx = document.createElement('canvas').getContext('2d');
    ctx.font = "12px 'Segoe-UI";
  }

  return ctx.measureText(text).width;
};

const BAR_AXIS_SPACE = 10;
interface SimpleBarChartProps {
  data: Data[];
  xKey: string;
  yKey: string;
  signedKey: string;
}

const SimpleBarChart: React.FC<SimpleBarChartProps> = ({
  data,
  xKey,
  yKey,
  signedKey,
}) => {
  const { theme } = useContext(ThemeContext);

  const maxTextWidth = useMemo(
    () =>
      data.reduce((acc, cur) => {
        const value = cur[xKey];
        const width = measureText12SegoeUI(value?.toLocaleString());
        if (width > acc) {
          return width;
        }
        return acc;
      }, 0),
    [data, xKey]
  );

  return (
    <ResponsiveContainer width={'100%'} height={300} debounce={50}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid horizontal={false} />
        <XAxis
          xAxisId={0}
          axisLine={false}
          tickLine={false}
          type="number"
          dataKey={xKey}
          tickFormatter={(value) => getCalculatedValue(value)}
          style={{ ...theme.fontConfig.regular, fontSize: 12 }}
        />
        <YAxis
          yAxisId={0}
          type="category"
          axisLine={false}
          tickLine={false}
          dataKey={yKey}
          style={{ ...theme.fontConfig.regular, fontSize: 12 }}
        />
        <Tooltip />
        <Bar layout="horizontal" dataKey={xKey} barSize={34} color="#4481B4">
          {data.map((d, index) => {
            return (
              <Cell
                key={`cell-${index}`}
                fill={colors[index]}
                style={{ padding: 5 }}
              />
            );
          })}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

enum SortTerm {
  VALUE = 'VALUE',
  QUANTITY = 'QUANTITY',
}

export const formatDate = (date: Date) => {
  if (date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    const formattedDate = `${year}-${month}-${day}`;
    return formattedDate;
  }
  return '';
};

export const OTIFChart = (props) => {
  const { companyName, minWidth } = props;
  const companyCodeMap = useAppSelector(getCompanyCodeMap);
  const [data, setData] = useState<Data[]>([
    { name: 'Cart', pv: 0, value: '' },
    { name: 'Submitted', pv: 0, value: '' },
    { name: 'Invoiced', pv: 0, value: '' },
    // { name: 'Shipped', pv: 0 },
  ]);

  const [sort, setSort] = useState<SortTerm>(SortTerm.VALUE);
  const [selectedDateId, setSelectedDateId] = useState<string>(
    ReportsDateSelectionOptionsArray[2].label
  );
  const [dateSelectionRange, setDateSelectionRange] =
    useState<SelectDateRange>();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUserType = useGetLoggedInUserType();
  const workspaceData = useAppSelector(getWorkspace);

  const updateSort = (newSortValue: SortTerm) => {
    setSort(newSortValue);
  };

  const [generateOtifReport, generateOtifReportResponse] =
    useGenerateOtifAbsoluteOrdersReportMutation();

  const appliedFilters = useAppSelector(getAppliedFilters);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);

  const selectedLinkedWorkspaceInviteId = linkedWorkSpaces?.find(
    (x) => x.id === selectedLinkedWorkSpace?.id
  )?.inviteId;
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const distributor_id =
    loggedInUserType === 'distributor'
      ? [companyCodeMap[selectedLinkedWorkspaceInviteId]]
      : getSelectedIds(ListInputItemOptions.distributors);

  useEffect(() => {
    const getSelectedValues = (key) =>
      getSelectedFilterValues(appliedFilters, key);
    const cfa_id = getSelectedIds(ListInputItemOptions.cfa);
    const cfa_name = getSelectedValues(ListInputItemOptions.cfa);
    const division_id = getSelectedIds(ListInputItemOptions.divisions);
    const division_name = getSelectedValues(ListInputItemOptions.divisions);
    const product_id = appliedFilters?.stringInputItem
      ? !_.isEmpty(
          appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
        )
        ? [appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]]
        : []
      : [];

    const distributor_name = getSelectedValues(
      ListInputItemOptions.distributors
    );
    const workspaceId =
      loggedInUserType === 'distributor'
        ? !_.isEmpty(selectedPrincipal.sellerId)
          ? selectedPrincipal.sellerId
          : selectedLinkedWorkSpace.principalWorkspaceId
        : workspaceData.id;

    if (
      (dateSelectionRange?.startDate &&
        dateSelectionRange?.endDate &&
        !_.isUndefined(companyCodeMap[selectedLinkedWorkspaceInviteId])) ||
      loggedInUserType !== 'distributor'
    ) {
      generateOtifReport({
        company_name: companyName,
        from_order_date: formatDate(dateSelectionRange?.startDate),
        to_order_date: formatDate(dateSelectionRange?.endDate),
        cfa_id,
        cfa_name,
        division_id,
        division_name,
        distributor_id,
        distributor_name,
        product_id,
        workspaceId,
      });
    }
  }, [
    dateSelectionRange,
    Object.keys(appliedFilters)?.length && appliedFilters,
    selectedPrincipal?.sellerId,
    loggedInUserType === 'distributor' && companyCodeMap,
  ]);

  useEffect(() => {
    if (
      generateOtifReportResponse?.isSuccess &&
      generateOtifReportResponse?.data
    ) {
      const otif_absolute_orders_details =
        generateOtifReportResponse?.data?.data?.otif_absolute_orders_details;
      if (otif_absolute_orders_details?.length) {
        const orderDetails = otif_absolute_orders_details[0];
        if (sort === SortTerm.VALUE) {
          const newData = [
            {
              name: 'Cart',
              pv: orderDetails?.cart_value,
              value: getCalculatedAmount(orderDetails?.cart_value?.toString()),
            },
            {
              name: 'Submitted',
              pv: orderDetails?.order_value,
              value: getCalculatedAmount(orderDetails?.order_value?.toString()),
            },
            {
              name: 'Invoiced',
              pv: orderDetails?.invoice_value,
              value: getCalculatedAmount(orderDetails?.order_value?.toString()),
            },
            // { name: 'Shipped', pv: orderDetails?.value_shipped_within_tat || 0 },
          ];
          setData(newData);
        } else {
          const newData = [
            {
              name: 'Cart',
              pv: orderDetails?.cart_quantity || 0,
              value: getCalculatedAmount(
                orderDetails?.cart_quantity?.toString()
              ),
            },
            {
              name: 'Submitted',
              pv: orderDetails?.order_quantity || 0,
              value: getCalculatedAmount(
                orderDetails?.order_quantity?.toString()
              ),
            },
            {
              name: 'Invoiced',
              pv: orderDetails?.invoice_quantity || 0,
              value: getCalculatedAmount(
                orderDetails?.invoice_quantity?.toString()
              ),
            },
            // { name: 'Shipped', pv: orderDetails?.qty_shipped_within_tat || 0 },
          ];
          setData([...newData]);
        }
      }
    }
  }, [generateOtifReportResponse, sort]);

  useEffect(() => {
    const dateRange = ReportsDateSelectionOptionsArray?.find(
      (x) => x.label === selectedDateId
    ).dateTime;
    setDateSelectionRange(dateRange);
  }, [selectedDateId]);

  return (
    <WrapperChartComponent
      headerText="Absolute Order"
      containerStyles={{ minWidth, flexBasis: '36%'}}
      component={
        generateOtifReportResponse?.isLoading ? (
          <View
            style={{
              height: 300,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <LoadingSpinner size={'small'} />
          </View>
        ) : (
          <SimpleBarChart data={data} xKey="pv" yKey="name" signedKey="value" />
        )
      }
      selectedDateId={selectedDateId}
      getDateSelectedId={(dateId: string) => {
        setSelectedDateId(dateId);
      }}
      showSort={true}
      updateSort={updateSort}
    />
  );
};
