import React, { useMemo, useState } from 'react';
import './payment-edit-screen.scss';
import {
  SVGS,
  View,
  Text,
  TouchableOpacity,
  defaultPaymentDetails,
  PaymentFieldKeys,
  paymentTypeFields,
  PaymentModeType,
  FieldState,
  PaymentDetailsMap,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';

export const PaymentEditScreen: React.FC = () => {
  const navigate = useNavigate();

  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsMap>({});
  const [paymentState, setPaymentState] = useState<{
    paymentMode: PaymentModeType | null;
    paymentType: string;
  }>({
    paymentMode: null,
    paymentType: '',
  });

  const renderInputField = (item: FieldState, index: number) => {
    const currentValue = paymentDetails[item.key] ?? '';
    const label = ` ${item.label}${item?.required ? '*' : ''} `;

    switch (item.type) {
      case 'dropdown':
        return <></>;
      case 'date':
        return <></>;
      case 'time':
        return <></>;
      default:
        return <></>;
    }
  };

  const renderPaymentFields = useMemo(() => {
    const defaultFields = [...defaultPaymentDetails];

    const paymentModeFields =
      paymentState.paymentMode && paymentTypeFields[paymentState.paymentMode]
        ? [...paymentTypeFields[paymentState.paymentMode]]
        : [];

    const narrationIndex = paymentModeFields.findIndex(
      (field) => field?.key === PaymentFieldKeys.NARRATION
    );

    const narrationField =
      narrationIndex >= 0
        ? paymentModeFields.splice(narrationIndex, 1)[0]
        : null;

    const finalPaymentFields = [
      ...defaultFields,
      ...paymentModeFields,
      ...(narrationField ? [narrationField] : []),
    ];

    return finalPaymentFields.map((field, index) => (
      <View key={`${field.key}-${index}`}>
        {renderInputField(field, index)}
      </View>
    ));
  }, [paymentState.paymentMode, renderInputField]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Edit Payment Details',
        onLeftPress: () => navigate(-1),
        leftIcon: SVGS.BackArrow,
      }}
    >
      <View className="edit-payment-container">
        <View>
          <Text className="payment-detail-header font-semibold">
            {'UPLOAD PAYMENT RECEIPT'}
          </Text>
          <Text className="payment-detail-sub-header font-regular">
            {'Upload your payment receipts. We accept JPG, PDF, PNG upto 5MB'}
          </Text>
        </View>

        <View className="upload-payment-media">
          <TouchableOpacity className="upload-payment-media-pick">
            <img src={SVGS.UploadFile} alt="Upload icon" />
            <Text className="upload-payment-media-pick--text font-regular">
              Upload
            </Text>
          </TouchableOpacity>
        </View>

        <View>
          <Text className="payment-detail-header font-semibold">
            {'PARSED PAYMENT Details'}
          </Text>
          <Text className="payment-detail-sub-header font-regular">
            {'The information below is pre-populated from the uploaded image'}
          </Text>
        </View>

        <View className="payment-details-content">{renderPaymentFields}</View>
      </View>
    </ScreenWrapper>
  );
};
