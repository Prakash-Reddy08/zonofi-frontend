import { Button, LinearProgress } from '@mui/material';
import { getFormattedAmount } from '@zonofi/common';
import * as React from 'react';
import './CreditsMetrics.scss';
import { GetBillingSummaryResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { ZoTooltip } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface ICreditsMetricsProps {
  billingSummary: GetBillingSummaryResponse;
  setIsTopUpModalOpen: (val: boolean) => void;
}

type Metric = {
  title: string;
  amount: number | string;
  message: string;
  count: number;
  color: string;
};
export const CreditsMetrics: React.FunctionComponent<ICreditsMetricsProps> = (
  props
) => {
  const { billingSummary, setIsTopUpModalOpen } = props;
  const metricsList = React.useMemo<Metric[]>(
    () => [
      {
        title: 'Utiltiy Usage',
        amount: Number(
          billingSummary?.consumptionReport
            ?.total_utility_conversation_charge ?? '0'
        ),
        message: '0.12',
        color: '#8C3CFF',
        count:
          billingSummary?.consumptionReport?.total_utility_conversation_count,
      },
      {
        title: 'Marketing Usage',
        amount: Number(
          billingSummary?.consumptionReport
            ?.total_marketing_conversation_charge ?? '0'
        ),
        message: '0.88',
        color: '#2ABB7F',

        count:
          billingSummary?.consumptionReport?.total_marketing_conversation_count,
      },
      {
        title: 'Order Usage',
        amount: '-',
        color: '#FFAB00',
        message: '',
        count: 0,
      },
      {
        title: 'Service Usage',
        amount: Number(
          billingSummary?.consumptionReport
            ?.total_service_conversation_charge ?? '0'
        ),
        message: '0.12',
        color: '#0067FF',
        count:
          billingSummary?.consumptionReport?.total_marketing_conversation_count,
      },
      {
        title: 'total',
        amount: Number(billingSummary?.consumptionReport?.total_charge ?? '0'),
        color: '#D9D9D9',
        count: 0,
        message: '',
      },
    ],
    [billingSummary]
  );
  const [total, setTotal] = React.useState<number>(0);

  const getTotalAmount = React.useMemo(() => {
    return metricsList
      ?.map((item) => Number(item?.amount))
      .filter((value) => !isNaN(value))
      .reduce((sum, value) => sum + value, 0);
  }, [billingSummary]);

  React.useEffect(() => {
    let total = getTotalAmount;
    if (billingSummary?.Balance?.balance > 0) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      total += Number(billingSummary?.Balance?.balance);
    }
    setTotal(total);
  }, [billingSummary]);

  const renderHeader = () => {
    return (
      <div
        style={{
          display: 'flex',
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
        }}
      >
        <div className="font-16-bold-black">
          Credits
          <div className="font-12-regular-primary">
            Plan credits will expire on{' '}
            {moment(billingSummary?.expiresOn).format('DD MMM YYYY')}
          </div>
        </div>
        <div className="credit-metrics-headers">
          <span className="credit-metrics-headers-text">
            <span>Credit</span>
            <ZoTooltip
              title={'This will appear as a field label'}
              arrowDirection="right"
            >
              <img src={SHARED_SVGS?.InfoGrey} alt="infoGray" />
            </ZoTooltip>
          </span>
          <span className="credit-metrics-headers-balance">
            ₹{billingSummary?.Balance?.balance}
          </span>

          <Button
            variant="contained"
            style={{
              textTransform: 'none',
              background:
                'linear-gradient(93.07deg, #32A7E8 6.97%, #8C3CFF 113.11%)',
              width: '125px',
            }}
            onClick={() => {
              setIsTopUpModalOpen(true);
            }}
          >
            <div className="font-14-bold-white">Top Up</div>
          </Button>
        </div>
      </div>
    );
  };

  const renderMetrics = () => {
    return (
      <div className="render-metrics-container">
        {metricsList?.slice(0, -1).map((eachMetric) => {
          return (
            <div className="each-metrics-container">
              <span className="each-metrics-container-title">
                {eachMetric?.title}{' '}
                <span
                  className="consumption-metrics-container-summery-credits-each-text-color"
                  style={{ backgroundColor: eachMetric?.color }}
                ></span>
              </span>
              <span className="each-metrics-container-amount">
                {eachMetric?.amount}
              </span>
              <span className="each-metrics-container-message">
                ₹{eachMetric?.message}/message
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  //   return (
  //     <div
  //       style={{
  //         display: 'flex',
  //         width: '100%',
  //         justifyContent: 'space-between',
  //         alignItems: 'center',
  //       }}
  //     >
  //       <div
  //         style={{
  //           display: 'flex',
  //           flexDirection: 'column',
  //           flex: 1,
  //           justifyContent: 'space-between',
  //           alignItems: 'center',
  //           borderRadius: '8px',
  //           border: '1px solid #D9D9D9',
  //           marginRight: '12px',
  //           padding: '16px',
  //           boxSizing: 'border-box',
  //           gap: '24px',
  //         }}
  //       >
  //         {renderMessageMetricHeaders()}
  //         {renderMessageMetricProgress()}
  //       </div>
  //       {/* <div
  //         style={{
  //           display: 'flex',
  //           flexDirection: 'column',
  //           flex: 1,
  //           justifyContent: 'space-between',
  //           alignItems: 'center',
  //           borderRadius: '8px',
  //           border: '1px solid #D9D9D9',
  //           marginRight: '12px',
  //           padding: '16px',
  //           boxSizing: 'border-box',
  //           gap: '24px',
  //         }}
  //       >
  //         {renderOrderMetricHeaders()}
  //         {renderOrderMetricProgress()}
  //       </div> */}
  //     </div>
  //   );
  // };
  return (
    <div
      style={{
        backgroundColor: 'white',
        padding: '16px',
        width: '100%',
        borderRadius: '8px',
        boxSizing: 'border-box',
        marginBottom: '12px',
      }}
    >
      {renderHeader()}
      {renderMetrics()}
      <div className="credit-metrics-bar">
        {metricsList.map((value, index) => {
          const percentage = (Number(value?.amount) / total) * 100;
          console.log(percentage, 'return the percentage');
          return (
            <div
              key={index}
              className="rupee-segment"
              style={{
                width: `${percentage}%`,
                backgroundColor: value?.color,
              }}
              title={value?.amount?.toString()}
            />
          );
        })}
      </div>
    </div>
  );
};
