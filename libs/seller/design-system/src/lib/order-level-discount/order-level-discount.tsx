import { Button, Divider, IconButton, InputBase } from '@mui/material';
import { DiscountType } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import * as React from 'react';
import { Image } from 'react-native';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';

interface OrderDataLine {
  sequence: string | number;
  orderId?: number;
  orderLineId?: number;
  poFileLineId?: string;
  skuCode: string;
  title: string;
  moq: number;
  quantity: number;
  price: number;
  newPrice: number;
  total: number;
  newQty: number;
  productVariantId: number;
  deleted: boolean;
  isEdited: boolean;
  uploadedProductName?: string;
  uploadedQty?: number;
  uploadedQuantity?: number;
  packSize?: number;
  promotionNames: Array<string>;

  discountedPrice: number;
  discountedTotal: number;
  promotionIds: string[];
  discountType?: DiscountType;
  discount?: number;
}

interface HandleDiscountPayload {
  discount: number;
  discountType: DiscountType;
}
export interface IOrderLevelDiscountProps {
  test?: any;
  ref?: React.Ref<PopupActions>;
  children: JSX.Element;
  handleApplyDiscount: (data: HandleDiscountPayload) => void;
  openDiscountPopup: boolean;
}

export const OrderLevelDiscount = (props: IOrderLevelDiscountProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [discountInputValue, setDiscountInputVaue] = React.useState(0);
  const [discountType, setDiscountType] = React.useState<'percent' | 'direct'>(
    'percent'
  );

  const header = () => (
    <div
      style={{
        display: 'flex',
        width: '100%',
        justifyContent: 'space-between',
        marginBottom: 18,
      }}
    >
      <div style={{ fontSize: 16, color: 'white' }}>
        <span style={{ ...theme.fontConfig.semiBold }}>
          Order Level Discount:
        </span>{' '}
        <span style={{ ...theme.fontConfig.regular }}>
          Please enter and apply the discount percentage below
        </span>
      </div>
    </div>
  );
  const discountInput = () => (
    <div
      style={{
        display: 'flex',
        color: '#F7F8F9',
        flexDirection: 'column',
        marginBottom: 15,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'row' }}>
        <span
          style={{
            height: 28,
            width: 36,
            display: 'flex',
            alignItems: 'center',
            background: 'white',
            borderTopLeftRadius: 4,
            borderBottomLeftRadius: 4,
            color: '#091E42',
            justifyContent: 'center',
            ...theme.fontConfig.bold,
            fontSize: 14,
            cursor: 'pointer',
          }}
          onClick={() => {
            if (discountType === 'percent') {
              setDiscountType('direct');
            } else {
              setDiscountType('percent');
            }
          }}
        >
          {discountType === 'percent' ? '%' : '₹'}
        </span>
        <input
          style={{
            height: 20,
            borderLeft: '1px solid #DCDFE4',
            borderRight: 0,
            borderTop: 0,
            borderBottom: 0,
            borderTopRightRadius: 4,
            borderBottomRightRadius: 4,
            color: '#091E42',
            paddingTop: 4,
            paddingBottom: 4,
            ...theme.fontConfig.bold,
            fontSize: 14,
            width: 250,
          }}
          onChange={(e) => {
            if (
              (Number(e.target.value) > -1 && Number(e.target.value) < 101) ||
              discountType === 'direct'
            ) {
              setDiscountInputVaue(Number(e.target.value));
            }
          }}
        />
        {applyBtn()}
      </div>
    </div>
  );
    const renderBody = () => (
      <div
        style={{
          display: 'flex',
          width: '100%',

          flexDirection: 'column',
          color: 'white',
        }}
      >
        <div
          style={{
            ...theme.fontConfig.regular,
            fontSize: 10,
            color: 'white',
            marginBottom: 12,
          }}
        >
          ESTIMATE:
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            ...theme.fontConfig.regular,
            fontSize: 12,
            color: '#F1F2F4',
            marginBottom: 4,
          }}
        >
          {' '}
          <div>Old Price</div> <div>{73}</div>{' '}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            ...theme.fontConfig.regular,
            fontSize: 12,
            color: '#F1F2F4',
            marginBottom: 4,
          }}
        >
          {' '}
          <div>10% Discount</div> <div>{73}</div>{' '}
        </div>
        <Divider
          sx={{
            height: 1,
            width: '100%',
            color: 'white',
            borderColor: 'white',
            backgroundColor: 'white',
            marginBottom: '10px',
            marginTop: '10px',
          }}
          orientation="horizontal"
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            ...theme.fontConfig.regular,
            fontSize: 12,
            color: '#F1F2F4',
            marginBottom: 4,
          }}
        >
          {' '}
          <div>Old Price</div> <div>{73}</div>{' '}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            ...theme.fontConfig.regular,
            fontSize: 12,
            color: '#F1F2F4',
            marginBottom: 4,
          }}
        >
          {' '}
          <div>10% Discount</div> <div>{73}</div>{' '}
        </div>
        <Divider
          sx={{
            height: 1,
            width: '100%',
            color: 'white',
            borderColor: 'white',
            backgroundColor: 'white',
            marginBottom: '10px',
            marginTop: '10px',
          }}
          orientation="horizontal"
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            ...theme.fontConfig.regular,
            fontSize: 12,
            color: '#F1F2F4',
            marginBottom: 4,
          }}
        >
          {' '}
          <div>Inline Total</div> <div>{73}</div>{' '}
        </div>
      </div>
    );
    const applyBtn = () => (
      <div
        style={{
          display: 'flex',
          // justifyContent: 'flex-end',
        }}
      >
        <Button
          style={{
            background: '#0067FF',
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            height: 28,
            color: 'white',
            cursor: 'pointer',
            textTransform: 'none',
            marginLeft: 6,
          }}
          onClick={() => {
            if (!_.isNaN(discountInputValue)) {
              //  const updatedLine = data?.find((line, i) => {
              //    return i === index;
              //  });

              props.handleApplyDiscount({
                discountType: discountType,
                discount: discountInputValue,
              });
            }
          }}
        >
          Apply
        </Button>
      </div>
    );
  return (
    <Popup
      position={'top center'}
      arrow={false}
      closeOnEscape
      closeOnDocumentClick
      open={props.openDiscountPopup}
      trigger={props.children}
    >
      <div
        style={{
          background: '#091E42',
          padding: 16,
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
        }}
      >
        {header()}
        {discountInput()}
      </div>
    </Popup>
  );
};
