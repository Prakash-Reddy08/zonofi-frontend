import {
  CustomerInviteResponse,
  InvPayment,
  Invoice,
  dispatch,
  getSelectedPrincipal,
  getWorkspace,
  updateSpaceName,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { LoadingSpinner, ThemeContext, DetailsItem } from '@zonofi/shared';
import React, { useContext, useMemo, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { currencyFormat } from '@zonofi/common';
export interface InvoiceDetailsSummaryProps {
  invoiceDetails: Invoice;
  isLoading: boolean;
}

interface SummaryItem {
  id: string;
  header: string;
  value: string | number | JSX.Element;
  color?: string;
  underline?: boolean;
  size?: number;
  bold?: boolean;
  list?: JSX.Element;
  horizontalLine?: boolean;
}

export const InvoiceDetailsSummary: React.FC<InvoiceDetailsSummaryProps> = ({
  invoiceDetails,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const workspace = useAppSelector(getWorkspace);
  const selectedSeller = useAppSelector(getSelectedPrincipal);
  const loggedInUserType = useGetLoggedInUserType();
  const [openModal, setOpenModal] = useState(false);
  const [modal, setModal] = useState(false);
  const ref = useRef(null) as any;
  const invoiceAmountPopupRef = useRef(null) as any;
  const popupRef = useRef() as any;
  const [width, setWidth] = useState(0);
  const handleLayout = () => {
    ref.current?.measure((_x: any, _y: any, width: any, _height: any) => {
      setWidth(width);
    });
  };

  const formatDate = (inputDate: string | Date) => {
    const date = new Date(inputDate);
    return `${date.getDate().toString().padStart(2, '0')}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}/${date.getFullYear()}`;
  };

  const invoiceAmount =
    !_.isUndefined(invoiceDetails?.invoiceAmount) &&
    !_.isNull(invoiceDetails?.invoiceAmount)
      ? currencyFormat.format(invoiceDetails?.invoiceAmount).replace('₹', '₹ ')
      : '₹ 0.00';

  const balanceAmount =
    !_.isUndefined(invoiceDetails?.paidAmount) &&
    !_.isNull(invoiceDetails?.paidAmount) &&
    !_.isNull(invoiceDetails?.invoiceAmount)
      ? currencyFormat
          .format(
            Number(invoiceDetails?.invoiceAmount) -
              Number(invoiceDetails?.paidAmount)
          )
          .replace('₹', '₹ ')
      : invoiceAmount;

  const invoiceDate =
    !_.isNull(invoiceDetails?.invoiceDate) &&
    !_.isUndefined(invoiceDetails?.invoiceDate)
      ? formatDate(invoiceDetails?.invoiceDate)
      : '-';

  const dueDate =
    !_.isNull(invoiceDetails?.dueDate) &&
    !_.isUndefined(invoiceDetails?.dueDate)
      ? formatDate(invoiceDetails?.dueDate)
      : '';

  const getContent = (header: string, text: string) => (
    <View style={{ flexDirection: 'column' }}>
      <Text
        style={[
          {
            fontSize: 12,
            color: theme.enableEdit ? theme.input.label : '#808285',
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          },
        ]}
      >
        {header}
      </Text>
      <Text
        style={{
          color: theme.text.primary,
          fontSize: 16,
          marginTop: 2,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        {text}
      </Text>
    </View>
  );

  const renderContent = (paymentObj: InvPayment) => {
    return (
      <View
        style={{
          marginTop: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {getContent('Received On', formatDate(paymentObj?.paymenDate))}
        {getContent('Txn Id', paymentObj?.paymentRefCode)}
        {getContent(
          'Amount',
          currencyFormat.format(paymentObj?.amountPaid).replace('₹', '₹ ')
        )}
      </View>
    );
  };

  const renderRecivedAmount = () => (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text
        style={{
          fontSize: 16,
          color: '#4F9E52',
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          marginRight: 4,
        }}
      >
        {!_.isUndefined(invoiceDetails?.paidAmount) &&
        !_.isNull(invoiceDetails?.paidAmount)
          ? currencyFormat
              .format(Number(invoiceDetails?.paidAmount))
              .replace('₹', '₹ ')
          : '₹ 0.00'}
      </Text>
      {invoiceDetails?.payments?.length > 0 && (
        <Popup
          ref={popupRef}
          trigger={
            <View>
              <Icon
                name="info"
                type="foundation"
                size={16}
                color={modal ? '#4481B4' : '#BFC0C2'}
              />
            </View>
          }
          open={modal}
          onOpen={() => setModal(true)}
          on={['focus', 'hover']}
          onClose={() => setModal(false)}
          position={['bottom left', 'bottom center']}
          contentStyle={{ zIndex: 420000 }}
        >
          <View
            style={{
              backgroundColor: theme?.menu?.background,
              borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
              height: 'auto',
              minWidth: 372,
              width: 'auto',
              shadowColor: '#00000029',
              shadowOffset: {
                width: 0,
                height: 3,
              },
              flexDirection: 'column',
              shadowOpacity: 0.6,
              shadowRadius: 6,
              padding: 20,
              borderRadius: 8,
            }}
          >
            <Text
              style={[
                {
                  fontSize: 12,
                  color: '#808285',
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                },
              ]}
            >
              RECEIVED AMOUNT
            </Text>
            <View style={{ flexDirection: 'column' }}>
              {invoiceDetails?.payments.map((item) => renderContent(item))}
            </View>
          </View>
        </Popup>
      )}
    </View>
  );

  const renderInvoiceAmount = () => (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text
        style={{
          fontSize: 16,
          color: theme.text.primary,
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          marginRight: 4,
        }}
      >
        {invoiceAmount}
      </Text>
      <Popup
        ref={invoiceAmountPopupRef}
        trigger={
          <View>
            <Icon
              name="info"
              type="foundation"
              size={16}
              color={openModal ? '#4481B4' : '#BFC0C2'}
            />
          </View>
        }
        open={openModal}
        onOpen={() => setOpenModal(true)}
        on={['focus', 'hover']}
        onClose={() => setOpenModal(false)}
        position={['bottom left', 'bottom center']}
        contentStyle={{ zIndex: 420000 }}
      >
        <View
          style={{
            backgroundColor: theme?.menu?.background,
            borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
            height: 153,
            minWidth: 152,
            width: 'auto',
            shadowColor: '#00000029',
            shadowOffset: {
              width: 0,
              height: 3,
            },
            flexDirection: 'column',
            shadowOpacity: 0.6,
            shadowRadius: 6,
            padding: 12,
            borderRadius: 8,
          }}
        >
          <Text
            style={[
              {
                fontSize: 12,
                color: '#808285',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              },
            ]}
          >
            INVOICE AMOUNT
          </Text>
          <View
            style={{
              flexDirection: 'column',
              marginTop: 8,
              height: '70%',
              justifyContent: 'space-between',
            }}
          >
            {getContent(
              'Invoice Amount',
              currencyFormat
                .format(invoiceDetails?.invoiceAmount)
                .replace('₹', '₹ ')
            )}
            {getContent(
              'Tax',
              currencyFormat
                .format(invoiceDetails?.taxApplied)
                .replace('₹', '₹ ')
            )}
          </View>
        </View>
      </Popup>
    </View>
  );

  const invoiceRaised = useMemo(() => {
    let name =
      (loggedInUserType === 'distributor'
        ? selectedSeller?.spaceName
        : workspace?.spaceName) || '';

    if (name?.length > 25) {
      name = name?.slice(0, 25) + '...';
    }
    return name;
  }, []);

  const upperSection: SummaryItem[] = [
    {
      id: 'invoiceAmount',
      header: 'Invoice Amount',
      value: renderInvoiceAmount(),
      size: 1.5,
      bold: true,
      list: (
        <Text
          style={{
            color: theme.enableEdit ? theme.input.label : '#808285',
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 12,
          }}
        >{`Invoiced On ${invoiceDate}`}</Text>
      ),
    },
    {
      id: 'receivedAmount',
      header: 'Received Amount',
      value: renderRecivedAmount(),
      color: '#4F9E52',
      list: (
        <Text
          style={{
            color: theme.enableEdit ? theme.input.label : '#808285',
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 12,
          }}
        >
          {invoiceDetails?.payments?.length > 0
            ? `Last Received On ${formatDate(
                invoiceDetails?.payments[invoiceDetails?.payments?.length - 1]
                  .paymenDate
              )}`
            : ''}
        </Text>
      ),
      size: 1.5,
    },
    {
      id: 'balanceAmount',
      header: 'Balance Amount',
      value: balanceAmount,
      list: (
        <Text
          style={{
            color: theme.enableEdit ? theme.input.label : '#808285',
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 12,
          }}
        >
          {Math.floor(
            Number(invoiceDetails?.invoiceAmount) -
              Number(invoiceDetails?.paidAmount)
          ) === 0
            ? '-'
            : dueDate?.length > 0 && `Due By ${dueDate}`}
        </Text>
      ),
      size: 1.5,
      color: '#F08943',
    },
    {
      id: 'invoiceRaisedBy',
      header: 'Invoice Raised By',
      value: invoiceRaised,
      bold: true,
      size: 1.5,
    },
    {
      id: 'lrNumber',
      header: 'LR Number',
      value: invoiceDetails?.LRNumber ?? '-',
      size: 2,
      list: (
        <Text
          style={{
            color: theme.enableEdit ? theme.input.label : '#808285',
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 12,
          }}
        >
          {!_.isNull(invoiceDetails?.LRDate) &&
          !_.isUndefined(invoiceDetails?.LRDate)
            ? `LR Date ${formatDate(invoiceDetails?.LRDate)}`
            : ''}
        </Text>
      ),
    },
  ];

  const itemWidth = 1500 / 8;

  const displayData = (item: SummaryItem) => {
    const bold = item.bold ?? false;
    const size = item.size ?? 1;

    return (
      <View
        key={item?.id}
        style={[
          { width: 200 },
          item.id === 'netInvoiceValue' && {
            borderRightWidth: 1,
            borderRightColor: theme.table.highlight,
          },
        ]}
      >
        <DetailsItem
          heading={item.header}
          value={item.value}
          padding={true}
          headingFont={theme.fontConfig.bold}
          underline={item.underline}
          textColor={item.color}
          valueFont={bold ? theme.fontConfig.bold : theme.fontConfig.regular}
          list={item.list}
          horizontalLine={item.horizontalLine}
        />
      </View>
    );
  };

  return (
    <View
      ref={ref}
      onLayout={handleLayout}
      // @ts-ignore
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 4,
        marginVertical: 10,
        padding: 8,
        height: 92,
        width: '100%',
        maxWidth: '110vw',
      }}
    >
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            height: 82,
            width: '100%',
          }}
        >
          {upperSection.map((item) => displayData(item))}
        </View>
      )}
    </View>
  );
};

export default InvoiceDetailsSummary;
