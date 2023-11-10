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
  ThemeContext,
  getSelectedFilterIds,
  getSelectedFilterValues,
} from '@zonofi/shared';
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';
import { SelectDateRange } from './DistributorReturnsChart';
import {
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  getWorkspace,
  useAppSelector,
  useGenerateOtifReportMutation,
  useLazyGetAllLocationsQuery,
  useLazyGetFilterDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

const colors = ['#00AAE7', '#ADD219', '#5156D2', '#75E0A3'];

let ctx;

const measureText12SegoeUI = (text) => {
  if (!ctx) {
    ctx = document.createElement('canvas').getContext('2d');
    ctx.font = "12px 'Segoe-UI";
  }

  return ctx.measureText(text).width;
};

const BAR_AXIS_SPACE = 10;

const SimpleBarChart = ({ data, xKey, yKey }) => {
  const { theme } = useContext(ThemeContext);

  const maxTextWidth = useMemo(
    () =>
      data.reduce((acc, cur) => {
        const value = cur[xKey];
        const width = measureText12SegoeUI(value.toLocaleString());
        if (width > acc) {
          return width;
        }
        return acc;
      }, 0),
    [data, xKey]
  );

  console.log(data, xKey, yKey);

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
          tickFormatter={(value) => value.toLocaleString()}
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
        <Bar layout="horizontal" dataKey={xKey} barSize={34}>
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

const formatDate = (date: Date) => {
  if (date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    const formattedDate = `${year}-${month}-${day}`;
    return formattedDate;
  }
  return '';
};

export const OTIFChart = () => {
  const [data, setData] = useState([
    { name: 'Cart', pv: 0 },
    { name: 'Submitted', pv: 0 },
    { name: 'Invoiced', pv: 0 },
    // { name: 'Shipped', pv: 0 },
  ]);
  const [absoluteOrdersData, setAbsoluteOrdersData] = useState({
    value: {
      cart: 0,
      submitted: 0,
      invoiced: 0,
      // shipped: 0,
    },
    quantity: {
      cart: 0,
      submitted: 0,
      invoiced: 0,
      // shipped: 0,
    },
  });

  const [sort, setSort] = useState<SortTerm>(SortTerm.VALUE);
  const [selectedDateId, setSelectedDateId] = useState<string>(
    ReportsDateSelectionOptionsArray[2].label
  );
  const [dateSelectionRange, setDateSelectionRange] =
    useState<SelectDateRange>();

  const updateSort = (newSortValue: SortTerm) => {
    setSort(newSortValue);
  };

  const [generateOtifReport, generateOtifReportResponse] =
    useGenerateOtifReportMutation();
  const [fetchCfas] = useLazyGetAllLocationsQuery();
  const [fetchDivisions] = useLazyGetFilterDivisionsQuery();

  const workspaceId = useAppSelector(getWorkspace).id;
  const appliedFilters = useAppSelector(getAppliedFilters);

  console.log('appliedFilters: ', appliedFilters.listInputItem);

  useEffect(() => {
    fetchCfas({
      workspaceId: workspaceId,
    });
    fetchDivisions({
      workspaceId: workspaceId,
      dispatchFilter: true,
      eitherOr: true,
    });
  }, []);

  useEffect(() => {
    const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
    const getSelectedValues = (key) =>
      getSelectedFilterValues(appliedFilters, key);

    const selectedCfaIds = getSelectedIds(ListInputItemOptions.cfa);
    const selectedCfaNames = getSelectedValues(ListInputItemOptions.cfa);
    const selectedDivIds = getSelectedIds(ListInputItemOptions.divisions);
    const selectedDivNames = getSelectedValues(ListInputItemOptions.divisions);

    if (dateSelectionRange?.startDate && dateSelectionRange?.endDate) {
      generateOtifReport({
        company_name: 'sunpharmaqa',
        from_order_date: formatDate(dateSelectionRange?.startDate),
        to_order_date: formatDate(dateSelectionRange?.endDate),
        cfa_id: selectedCfaIds[0] || '',
        cfa_name: selectedCfaNames[0] || '',
        division_id: selectedDivIds[0] || '',
        division_name: selectedDivNames[0] || '',
      });
    }
  }, [dateSelectionRange, appliedFilters]);

  useEffect(() => {
    if (
      generateOtifReportResponse?.isSuccess &&
      generateOtifReportResponse?.data
    ) {
      const otif_absolute_orders_details =
        generateOtifReportResponse?.data?.data?.otif_absolute_orders_details;
      if (otif_absolute_orders_details?.length) {
        const orderDetails = otif_absolute_orders_details[0];
        setAbsoluteOrdersData({
          value: {
            cart: orderDetails?.cart_value || 0,
            submitted: orderDetails?.order_value || 0,
            invoiced: orderDetails?.invoice_value || 0,
            // shipped: orderDetails?.value_shipped_within_tat || 0,
          },
          quantity: {
            cart: orderDetails?.cart_quantity || 0,
            submitted: orderDetails?.order_quantity || 0,
            invoiced: orderDetails?.invoice_quantity || 0,
            // // shipped: orderDetails?.qty_shipped_within_tat || 0,
          },
        });
        if (sort === SortTerm.VALUE) {
          const newData = [
            { name: 'Cart', pv: orderDetails?.cart_value || 0 },
            { name: 'Submitted', pv: orderDetails?.order_value || 0 },
            { name: 'Invoiced', pv: orderDetails?.invoice_value || 0 },
            // { name: 'Shipped', pv: orderDetails?.value_shipped_within_tat || 0 },
          ];
          setData([...newData]);
        } else {
          const newData = [
            { name: 'Cart', pv: orderDetails?.cart_quantity || 0 },
            { name: 'Submitted', pv: orderDetails?.order_quantity || 0 },
            { name: 'Invoiced', pv: orderDetails?.invoice_quantity || 0 },
            // { name: 'Shipped', pv: orderDetails?.qty_shipped_within_tat || 0 },
          ];
          setData([...newData]);
        }
      }
    }
  }, [generateOtifReportResponse]);

  useEffect(() => {
    generateOtifReport({
      company_name: 'sunpharmaqa',
      from_order_date: '2023-11-01',
      to_order_date: '2023-11-01',
    });
  }, []);

  useEffect(() => {
    const dateRange = ReportsDateSelectionOptionsArray?.find(
      (x) => x.label === selectedDateId
    ).dateTime;
    setDateSelectionRange(dateRange);
  }, [selectedDateId]);

  useEffect(() => {
    if (sort === SortTerm.VALUE) {
      const newData = [
        { name: 'Cart', pv: absoluteOrdersData.value.cart },
        { name: 'Submitted', pv: absoluteOrdersData.value.submitted },
        { name: 'Invoiced', pv: absoluteOrdersData.value.invoiced },
        // { name: 'Shipped', pv: absoluteOrdersData.value.shipped },
      ];
      setData([...newData]);
    } else {
      const newData = [
        { name: 'Cart', pv: absoluteOrdersData.quantity.cart },
        { name: 'Submitted', pv: absoluteOrdersData.quantity.submitted },
        { name: 'Invoiced', pv: absoluteOrdersData.quantity.invoiced },
        // // { name: 'Shipped', pv: absoluteOrdersData.quantity.shipped },
      ];
      setData([...newData]);
    }
  }, [sort]);

  return (
    <WrapperChartComponent
      headerText="Absolute Order"
      component={
        generateOtifReportResponse?.isLoading ? (
          <LoadingSpinner size={'small'} />
        ) : (
          <SimpleBarChart data={data} xKey="pv" yKey="name" />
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
