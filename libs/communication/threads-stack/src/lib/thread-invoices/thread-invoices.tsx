import { ChatActionType, getFormattedAmount } from '@zonofi/common';
import { EmptyView } from '@zonofi/seller-design-system';
import {
  ChannelDetails,
  Invoice,
  PaymentInvoicesPayloadProps,
  PrincipalWorkspaceDetails,
  dispatch,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  updateChatActionDrawer,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  SelectedTabEnum,
  Theme,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect } from 'react';
import { TailSpin } from 'react-loader-spinner';
import { formatTime } from '../thread-orders/thread-orders';
import './styles.scss';
import Icon from 'react-native-easy-icon';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface ThreadInvoiceProps {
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

const renderDays = (dueDate: string) => {
  const dueDate_ = new Date(dueDate);
  const currentDate = new Date();
  const timeDifference = dueDate_.getTime() - currentDate.getTime();
  const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));
  return daysDifference < 0 ? 0 : daysDifference;
};

export const getThreadInvoiceItem = (
  invoice: Invoice,
  theme: Theme,
  width: string,
  tab: number,
  showHr: boolean,
  height: number,
  subType: SelectedTabEnum,
  showRight?: boolean
) => {
  return (
    <>
      <li
        className="thread-orders-items-ul-item"
        onClick={() => {
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.VIEW_INVOICE,
              entityId: invoice?.id,
              customerId: invoice?.inviteId,
              onClickNavigation: () => {
                dispatch(
                  updateChatActionDrawer({
                    open: false,
                    type: ChatActionType.DETAILS,
                    subType: subType,
                    suggestions: [],
                    entityId: '',
                    tab,
                    animations: false,
                    customerId: '',
                    timetoken: '',
                  })
                );
              },
            })
          );
        }}
        style={{ width, height }}
      >
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcCenter,
          }}
        >
          <img
            src={COMMS_SVGS.ChatAvatarInvoiceIcon}
            alt=""
            style={{ height: 36, width: 36, ...globalStyles.mR8 }}
          />
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
            }}
          >
            <div
              className="comms-font-size-regular thread-orders-items-font colorHover"
              style={{
                ...theme.fontConfig.semiBold,
                fontWeight: 500,
                color: '#000',
              }}
            >{`Invoice: ${invoice?.docNumber ?? '<Not Available>'}`}</div>
            <div
              className="comms-font-size-semi-regular thread-orders-items-font"
              style={{
                ...theme.fontConfig.regular,
                color: '#595959',
              }}
            >{`${moment(invoice?.invoiceDate).format('Do MMM')}${
              invoice?.dueDate && renderDays(invoice?.dueDate) !== 0
                ? ` •  Due in ${renderDays(invoice?.dueDate)} days`
                : ''
            }`}</div>
          </div>
        </div>

        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <div
            className="comms-font-size-regular thread-orders-items-font"
            style={{
              ...theme.fontConfig.regular,
              color: '#262626',
            }}
          >
            {getFormattedAmount(Number(invoice?.invoiceAmount), true)}
          </div>
          {showRight && (
            <div className="arrow right" style={{ ...globalStyles.mL10 }}>
              <Icon
                type="entypo"
                name="chevron-thin-right"
                size={20}
                color={'#262626'}
              />
            </div>
          )}
        </div>
      </li>
      {/* {showHr && <div className="thread-invoice-hr-line" />} */}
    </>
  );
};

export const ThreadInvoices: React.FC<ThreadInvoiceProps> = ({ goBack }) => {
  const [fetchInvoices, invoicesResponse] = useLazyGetInvoiceListQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const { theme } = React.useContext(ThemeContext);
  const [invoiceData, setInvoiceData] = React.useState<any>();
  const channel = useAppSelector(getCurrentChannel);

  useEffect(() => {
    if (channel?.customerId) {
      fetchInvoices(getInvoicePayload(selectedPrincipal, channel));
    }
  }, [channel?.id]);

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
              style={{ marginLeft: 6, marginRight: 10, marginTop: 6 }}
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
          <div style={{ height: '95vh', ...globalStyles.displayFlex }}>
            <EmptyView
              image={COMMS_SVGS.EmptyTable}
              header={'Sorry, we couldn’t find any Invoices'}
              subHeader={''}
            />
          </div>
        ) : (
          !_.isUndefined(invoiceData) &&
          Object.keys(invoiceData)?.map((x) => (
            <div
              style={{ ...globalStyles.flexRow, ...globalStyles.flexColumn }}
            >
              <ul className="thread-orders-items-ul">
                <p
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontWeight: 500,
                    color: '#595959',
                  }}
                  className="comms-font-size-regular thread-order-time-stamp-text thread-orders-items-font"
                >
                  {x ?? ''}
                </p>
                {invoiceData?.[x]?.map((invoice: Invoice) =>
                  getThreadInvoiceItem(
                    invoice,
                    theme,
                    'auto',
                    1,
                    false,
                    48,
                    SelectedTabEnum.INVOICES,
                    true
                  )
                )}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
