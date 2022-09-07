import { useAppSelector } from '../../../Hooks/useReduxHook';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Treemap } from 'recharts';
import { getDayBookState } from 'State/Ducks/DayBook/Operations';
import WarningIcon from '../../../Assets/warningSymbol.svg';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';

const COLORS = [
  '#46917C',
  '#A84F44',
  '#755F98',
  '#439EC9',
  '#5466B1',
  '#DEA944',
  '#BC709F',
  '#D08937',
];

const VARIATION_COLORS = [
  '#418370',
  '#9A4A40',
  '#655283',
  '#3797C4',
  '#4557A3',
  '#CB9A3E',
  '#AA608E',
  '#BE7D33',
];

export interface DueByRouteProps {
  workspaceID: string;
  DueByRouteData: any;
}

export const DueByRoute: React.FC<DueByRouteProps> = ({
  workspaceID,
  DueByRouteData,
}) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function getData() {
      await DueByRouteData({
        workspaceId: workspaceID,
      });
    }
    if (workspaceID) {
      getData();
    }
  }, [workspaceID]);

  const dayBookState = useAppSelector(getDayBookState);

  useEffect(() => {
    if (dayBookState?.dueByRoutes) {
      const totalAmount = _.sumBy(dayBookState.dueByRoutes, 'dueAmount');
      setData(
        dayBookState.dueByRoutes.reduce((filteredResponse, item) => {
          const contribution = calculatePercentage(
            item?.dueAmount,
            totalAmount
          );
          if (contribution > 5) {
            filteredResponse.push({
              name: item?.routeName ?? '',
              children: [
                {
                  size: contribution,
                  invoiceAmount: item?.dueAmount,
                },
              ],
              invoiceCount: item?.noOfDueInvoices ?? '',
            });
          }
          return filteredResponse;
        }, []) ?? []
      );
    }
  }, [dayBookState]);

  const calculatePercentage = (partialValue, totalValue) => {
    return _.round((100 * partialValue) / totalValue, 2);
  };

  const [height, setHeight] = useState(0);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    let height = document.getElementById('treeContainer')?.clientHeight ?? 0;
    let width = document.getElementById('treeContainer')?.clientWidth ?? 0;
    setHeight(height);
    setWidth(width);
  }, []);
  const CustomizedContent = (props: any) => {
    const {
      root,
      depth,
      x,
      y,
      width,
      height,
      index,
      colors,
      variationColors,
      name,
      value,
      invoiceCount,
    } = props;
    return depth === 1 ? (
      <g>
        <rect
          x={x}
          y={y}
          width={height > 100 ? width - 4 : width / 2}
          height={height > 100 ? height / 2 : height - 4}
          style={{
            fill: depth === 1 ? colors[index] : 'none',
            stroke: 'none',
          }}
        />
        <rect
          x={height > 100 ? x : x + width / 2}
          y={height > 100 ? y + height / 2 : y}
          width={height > 100 ? width - 4 : width / 2 - 4}
          height={height > 100 ? height / 2 - 4 : height - 4}
          style={{
            fill: depth === 1 ? variationColors[index] : 'none',
            stroke: 'none',
          }}
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12.685"
          height="16.708"
          x={height > 100 ? x + width / 2 - 7 : x + width / 4 - 7}
          y={height > 100 ? y + height / 4 - 14 : y + height / 2 - 14}
          strokeWidth={0}
          textAnchor="middle"
          viewBox="0 0 12.685 16.708"
        >
          <path
            id="Path_301998"
            data-name="Path 301998"
            d="M126.524,1038.343a2.819,2.819,0,1,1,2.819,2.819A2.819,2.819,0,0,1,126.524,1038.343Zm2.819-1.409a1.409,1.409,0,1,0,1.409,1.409A1.409,1.409,0,0,0,129.343,1036.933ZM123,1038.343a6.343,6.343,0,0,1,12.685,0,11.569,11.569,0,0,1-2.233,6.341,21.336,21.336,0,0,1-3.208,3.673,1.335,1.335,0,0,1-1.8,0,21.336,21.336,0,0,1-3.208-3.673A11.569,11.569,0,0,1,123,1038.343Zm6.343-4.933a4.933,4.933,0,0,0-4.933,4.933,10.178,10.178,0,0,0,1.989,5.549,19.963,19.963,0,0,0,2.944,3.381,19.963,19.963,0,0,0,2.944-3.381,10.178,10.178,0,0,0,1.989-5.549A4.933,4.933,0,0,0,129.343,1033.41Z"
            transform="translate(-123 -1032)"
            fill="#fff"
            fill-rule="evenodd"
          />
        </svg>
        {name ? (
          <text
            x={height > 100 ? x + width / 2 : x + width / 4}
            y={height > 100 ? y + height / 4 + 14 : y + height / 2 + 14}
            textAnchor="middle"
            fill="#fff"
            strokeWidth={0}
            fontWeight={600}
            fontSize={12}
          >
            {height > 100
              ? width < 100
                ? name.length > 5
                  ? `${name.substring(0, 4)}...`
                  : name
                : name
              : width / 2 < 100
              ? name.length > 5
                ? `${name.substring(0, 4)}...`
                : name
              : name}
          </text>
        ) : null}
        {invoiceCount ? (
          <text
            x={height > 100 ? x + width / 2 : x + (width * 3) / 4}
            y={height > 100 ? y + (height * 3) / 4 - 10 : y + height / 2 - 10}
            textAnchor="middle"
            fill="#fff"
            strokeWidth={0}
            fontWeight={300}
            fontSize={10}
          >
            {invoiceCount} invoices
          </text>
        ) : null}
        {value ? (
          <text
            x={height > 100 ? x + width / 2 : x + (width * 3) / 4}
            y={height > 100 ? y + (height * 3) / 4 + 10 : y + height / 2 + 10}
            textAnchor="middle"
            fill="#fff"
            strokeWidth={0}
            fontWeight={300}
            fontSize={17}
          >
            ₹{value}
          </text>
        ) : null}
      </g>
    ) : null;
  };
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Due by Route</Text>
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      <div
        id="treeContainer"
        style={{
          height: '84%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {data?.length > 0 ? (
          <Treemap
            width={width}
            height={height}
            data={data}
            dataKey="invoiceAmount"
            stroke="#21222B"
            fill="#8884d8"
            content={
              <CustomizedContent
                colors={COLORS}
                variationColors={VARIATION_COLORS}
              />
            }
          ></Treemap>
        ) : (
          <View style={styles.emptyState}>
            <EmptyStateView
              link={WarningIcon}
              title={'At this moment, there is no data.'}
            />
          </View>
        )}
      </div>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    height: '32%',
    width: '100%',
    backgroundColor: '#21222B',
    borderRadius: 6,
    padding: 10,
  },
  titleContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '16%',
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: '16rem',
    lineHeight: '21rem',
    fontWeight: 'bold',
    fontStyle: 'Fira Sans',
  },
  viewAllText: {
    color: '#4CA6D0',
    textDecorationLine: 'underline',
    fontSize: '12rem',
    lineHeight: '16rem',
    fontStyle: 'Fira Sans',
  },
  emptyState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '84%',
  },
});
