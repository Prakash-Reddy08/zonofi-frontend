import { SVGS } from '@zonofi/commerce-design-system';
import { getFormattedAmount } from '@zonofi/common';
import { EmptyView } from '@zonofi/seller-design-system';
import {
  ChannelDetails,
  ChatActionType,
  Invoice,
  PaymentInvoicesPayloadProps,
  PrincipalWorkspaceDetails,
  dispatch,
  getPrincipalWorkspaceDetails,
  updateChatActionDrawer,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  SelectedTabEnum,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect } from 'react';
import { TailSpin } from 'react-loader-spinner';

interface ThreadInvoiceProps {
  channel: ChannelDetails;
  goBack: () => void;
}

const startDate = new Date(moment().subtract(365, 'days').format('YYYY-MM-DD'));
const endDate = new Date(moment().format('YYYY-MM-DD'));

export const getInvoicePayload = (
  selectedPrincipal: PrincipalWorkspaceDetails,
  channel: ChannelDetails
) => {
  const requestObject: PaymentInvoicesPayloadProps = {
    startDate: `${moment(startDate, 'DD/MM/YYYY').format(
      'YYYY-MM-DD'
    )} 00:00:00`,
    endDate: `${moment(endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')} 23:59:59`,
    pageNo: 1,
    pageSize: 100,
    sortBy: 'orderDate',
    sortDirection: 'DESC',
    workspaceId: selectedPrincipal?.sellerId,
    inviteId: channel?.customerId,
  };
  return requestObject;
};

export const ThreadInvoices: React.FC<ThreadInvoiceProps> = ({
  channel,
  goBack,
}) => {
  const [fetchInvoices, invoicesResponse] = useLazyGetInvoiceListQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const { theme } = React.useContext(ThemeContext);
  const [invoiceData, setInvoiceData] = React.useState<any>();

  useEffect(() => {
    fetchInvoices(getInvoicePayload(selectedPrincipal, channel));
  }, []);

  useEffect(() => {
    if (invoicesResponse?.data?.invoices) {
      const data_ = invoicesResponse?.data?.invoices;
      const data = [...data_]
        ?.sort(
          (a, b) =>
            new Date(b?.invoiceDate).getTime() -
              new Date(a?.invoiceDate).getTime() ||
            parseInt(b?.invoiceDate.slice(-3)) -
              parseInt(a?.invoiceDate.slice(-3))
        )
        .map((c) => ({
          ...c,
          date: moment(new Date(c?.invoiceDate))
            .format('Do MMM, YYYY')
            ?.toUpperCase(),
          time: formatTime(c?.invoiceDate),
        }));

      const groupedInvoiceData = data.reduce((acc: any, current) => {
        const date = current?.date;
        if (!acc[date]) {
          acc[date] = [];
        }
        acc[date].push(current);
        return acc;
      }, {});
      setInvoiceData(groupedInvoiceData);
    }
  }, [invoicesResponse]);

  const formatTime = (inputDateString: string) => {
    const inputDate = new Date(inputDateString);
    const formattedTime = inputDate.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    return formattedTime;
  };

  const renderDays = (dueDate: string) => {
    const dueDate_ = new Date(dueDate);
    const currentDate = new Date();
    const timeDifference = dueDate_.getTime() - currentDate.getTime();
    const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));
    return daysDifference < 0 ? 0 : daysDifference;
  };

  return (
    <div style={globalStyles.flexColumn}>
      <div className="pn-header">
        <div className="pn-header__left">
          <div
            onClick={() => {
              goBack();
            }}
            style={{ cursor: 'pointer' }}
          >
            <img
              src={SHARED_SVGS.ArrowLeft}
              alt=""
              style={{ marginLeft: 16, marginRight: 16, marginTop: 6 }}
            />
          </div>

          <div className="pn-header__left__text comms-font-size-regular">
            Invoices
          </div>
        </div>
      </div>

      <div className="thread-orders-items-list-container">
        {invoicesResponse?.isLoading ? (
          <div
            style={{
              ...globalStyles.flexRowAlCenterJcCenter,
              height: '85vh',
              width: '100%',
              ...globalStyles.displayFlex,
            }}
          >
            <TailSpin
              height={40}
              width={40}
              color={'#6ABE4D'}
              strokeWidth={2.6}
              // ariaLabel="loading"
            />
          </div>
        ) : invoicesResponse?.data?.invoices?.length === 0 ? (
          <EmptyView
            image={SVGS.NoProducts}
            header={'Sorry, we couldn’t find any Invoices'}
            subHeader={''}
          />
        ) : (
          !_.isUndefined(invoiceData) &&
          Object.keys(invoiceData)?.map((x) => (
            <div
              style={{ ...globalStyles.flexRow, ...globalStyles.flexColumn }}
            >
              <ul className="thread-orders-items-ul">
                <p
                  style={theme.fontConfig.semiBold}
                  className="comms-font-size-semi-bold thread-order-time-stamp-text thread-orders-items-font"
                >
                  {x ?? ''}
                </p>
                {invoiceData?.[x]?.map((invoice: Invoice) => (
                  <li
                    className="thread-orders-items-ul-item"
                    onClick={() => {
                      dispatch(
                        updateChatActionDrawer({
                          open: true,
                          type: ChatActionType.VIEW_INVOICE,
                          entityId: invoice?.id,
                          customerId: invoice?.inviteId,
                          onClicNavigation: () => {
                            dispatch(
                              updateChatActionDrawer({
                                open: false,
                                type: ChatActionType.DETAILS,
                                subType: SelectedTabEnum.ORDERS,
                                suggestions: [],
                                entityId: '',
                                customerId: '',
                                timetoken: '',
                              })
                            );
                          },
                        })
                      );
                    }}
                  >
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenterJcCenter,
                      }}
                    >
                      <img
                        src={SHARED_SVGS.InvoiceIcon}
                        alt=""
                        style={{ height: 24, width: 24, ...globalStyles.mR8 }}
                      />
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexColumn,
                        }}
                      >
                        <div
                          className="comms-font-size-semi-bold thread-orders-items-font"
                          style={{
                            ...theme.fontConfig.semiBold,
                            color: '#676769',
                          }}
                        >{`Invoice: ${
                          invoice?.docNumber ?? '<Not Available>'
                        }`}</div>
                        <div
                          className="comms-font-size-semi-regular thread-orders-items-font"
                          style={{
                            ...theme.fontConfig.regular,
                            color: '#676769',
                          }}
                        >{`${moment(invoice?.invoiceDate).format('Do MMM')}${
                          invoice?.dueDate && renderDays(invoice?.dueDate) !== 0
                            ? ` •  Due in ${renderDays(invoice?.dueDate)} days`
                            : ''
                        }`}</div>
                      </div>
                    </div>
                    <div
                      className="comms-font-size-semi-bold thread-orders-items-font"
                      style={{
                        ...theme.fontConfig.semiBold,
                        color: '#676769',
                      }}
                    >
                      {getFormattedAmount(Number(invoice?.invoiceAmount))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
