/* eslint-disable prefer-const */
import React /*{ useState }*/ from 'react';
import { BaseLayout } from '../layout';
import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import './upload-summary.scss';
import {
  Avatar,
  BottomModal,
  // DateRangeFilter,
  FieldOpsUploadSummaryScreenProvider,
  // FilterModal,
  InternalNotes,
  IssueCard,
  NetworkStatus,
  OrderCardComp,
  PaymentCardComp,
  // useCustomDateRange,
  useFieldOpsUploadSummaryScreen,
  // useUrlDateRange,
} from '@zonofi/seller-hub';
import moment from 'moment';
// import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';

const UploadSummaryInner: React.FC = () => {
  const {
    isVisible,
    title,
    leftText,
    showHeader,
    showDivider,
    onLeftAction,
    closeModal,
    children: bottomModalChildren,
    bottomButton,
    onBottomAction,
    getTripSummaryAPIResponse,
    renderTabs,
  } = useFieldOpsUploadSummaryScreen();

  // const [showFilter, setShowFilter] = useState<boolean>(false);
  // const [filterPage, setFilterPage] = useState<string>('');

  // const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  // const { applyNewDateRange } = useCustomDateRange();

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Upload Summary',
          subtitle: 'Today',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
            // {
            //   icon: (
            //     <DateRangeFilter
            //       dateRange={appliedDateRange}
            //       setDateRange={(datesRange) => {
            //         applyNewDateRange(datesRange as DateRangeState);
            //       }}
            //       handleCustomRange={() => {
            //         setFilterPage('DateRange');
            //         setShowFilter(true);
            //       }}
            //     />
            //   ),
            //   allowCustomStyle: true,
            // },
          ],
        }}
        screenProps={{
          tabs: renderTabs(),
        }}
      >
        <div className="upload-summary font-regular">
          {getTripSummaryAPIResponse?.data?.map((i, idx) => {
            return (
              <Accordion className="upload-summary-accordion" key={idx}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <div className="upload-summary-accordion-summary">
                    <Avatar title={i?.customerName} />
                    <div className="upload-summary-accordion-summary-title">
                      <span className="font-semibold">{i?.customerName}</span>
                      <div className="upload-summary-accordion-summary-info">
                        <span>Code: NA</span>
                        <div className="upload-summary-accordion-summary-dot" />
                        <span>7022477834</span>
                      </div>
                    </div>
                  </div>
                </AccordionSummary>
                <AccordionDetails
                  sx={{ p: 0, backgroundColor: '#f5f5f5', borderRadius: 10 }}
                >
                  <div className="upload-summary-accordion-details">
                    {i?.groupedMessages?.map((msg) => {
                      let id = msg?.entityId;
                      console.log('entityId : ', id);
                      let content = msg?.originalMessages?.[0]?.content || '';
                      let time =
                        moment(msg?.originalMessages?.[0]?.timestamp).format(
                          'hh:mm A'
                        ) || '';
                      switch (msg?.entityType) {
                        case 'payment':
                          return <PaymentCardComp key={id} />;
                        case 'issue':
                          return (
                            <IssueCard
                              key={id}
                              msg={content}
                              time={time}
                              id={id}
                              status="Open"
                            />
                          );
                        case 'order':
                          console.log('msg, ', msg, ' id : ', id);
                          return (
                            <OrderCardComp
                              key={id}
                              id={id}
                              time={time}
                              orderNumber={'-'}
                              skus={msg?.totalLineItems}
                              amount={msg?.totalWithTax}
                              msgs={msg?.originalMessages?.map(
                                (i) => i?.content
                              )}
                            />
                          );
                        case 'internal_note':
                          return (
                            <InternalNotes
                              key={id}
                              note={content}
                              time={time}
                            />
                          );
                        default:
                          return null;
                      }
                    })}
                  </div>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </div>
      </BaseLayout>
      {isVisible && (
        <BottomModal
          isVisible={isVisible}
          title={title}
          showHeader={showHeader}
          showDivider={showDivider}
          leftText={leftText}
          onLeftAction={onLeftAction || closeModal}
          children={bottomModalChildren}
          bottomButton={bottomButton}
          onBottomAction={onBottomAction}
          footerStyle={{
            backgroundColor: '#f0f0f0',
            boxShadow: 'none',
          }}
        />
      )}
      {/* <FilterModal
        route={FilterRoute.Order}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      /> */}
    </>
  );
};
export const FieldOpsUploadSummaryScreen: React.FC = () => {
  return (
    <FieldOpsUploadSummaryScreenProvider>
      <UploadSummaryInner />
    </FieldOpsUploadSummaryScreenProvider>
  );
};
