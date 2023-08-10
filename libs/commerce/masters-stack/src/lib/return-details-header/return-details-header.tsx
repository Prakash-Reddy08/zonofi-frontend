import { SVGS } from '@zonofi/commerce-design-system';
import {
  CustomSvg,
  LoadingSpinner,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useState, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import {
  getPrincipalWorkspaceDetails,
  useCreateReturnMutation,
  useAppSelector,
  useDeleteReturnMutation,
  useSubmitReturnByCustomerMutation,
  useApproveReturnMutation,
  ReturnOrderLine,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import DeleteWarningModal from '../delete-warning-modal/delete-warning-modal';
import SuccessModal from '../success-modal/success-modal';
import { useSearchParams } from 'react-router-dom';

/* eslint-disable-next-line */
export interface ReturnDetailsHeaderProps {
  id?: number;
  status: string;
  isNew: boolean;
  isEmpty: boolean;
  isEdit: boolean;
  setIsEdit?: (val: boolean) => void;
  goBack: () => void;
  refNumber?: string;
  cfaId?: string;
  returnLines?: any[];
}

export const ReturnDetailsHeader: React.FC<ReturnDetailsHeaderProps> = ({
  id,
  status,
  isNew,
  isEmpty,
  isEdit,
  setIsEdit,
  goBack,
  refNumber,
  cfaId = '',
  returnLines = [],
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [searchParams] = useSearchParams();
  const customerId = searchParams.get('customerId');

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [hoverId, setHoverId] = useState(-1);
  const [deleteWarning, setDeleteWarning] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);

  const [createReturn, createResponse] = useCreateReturnMutation();
  const [deleteReturn, deleteResponse] = useDeleteReturnMutation();
  const [submitReturn, submitResponse] = useSubmitReturnByCustomerMutation();
  const [approveReturn, approveResponse] = useApproveReturnMutation();

  const onApprove = () => {
    let lines = returnLines?.map((item) => {
      return {
        productVariantId: item?.productVariantId,
        quantity: item?.quantity || item?.returnQty || 0,
        returnType: '',
        status: item?.status,
      };
    });
    approveReturn({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      customerId: String(customerId),
      status: 'IN_REVIEW',
      returnOrderId: Number(id),
      lines: lines,
    });
  };

  const onCreate = () => {
    createReturn({
      sellerWorkspace: selectedPrincipal?.sellerId,
      customerId: selectedPrincipal?.inviteId,
      cfaId: cfaId,
      importSource: 'manual',
      orderPlacedAt: moment().format('YYYY/MM/DD'),
      lines: returnLines?.map((item) => {
        return {
          productVariantId: item?.productVariantId,
          invoiceId: item?.selectedInvoice?.invoiceId,
          batchId: item?.id,
          quantity: item?.quantity || item?.returnQty || 0,
          invoiceNumber: item?.selectedInvoice?.invoiceNumber,
          category: item?.category === 'expired' ? 'E' : 'NE',
        };
      }),
    });
  };

  const onDelete = () => {
    deleteReturn({
      sellerWorkspace: selectedPrincipal?.sellerId,
      customerId: selectedPrincipal.inviteId,
      cfaId: cfaId,
      returnOrderId: Number(id),
    });
  };

  const onSubmit = () => {
    if (createResponse?.data?.id || id) {
      submitReturn({
        sellerWorkspace: selectedPrincipal.sellerId,
        returnOrderId: createResponse?.data?.id || id || 0,
        status: 'SUBMITTED',
        customerId: selectedPrincipal?.inviteId,
      });
    }
  };

  useEffect(() => {
    if (submitResponse.isSuccess && submitResponse.data) {
      setOpenSuccessModal(true);
    }
  }, [submitResponse]);

  useEffect(() => {
    // console.log('approveResponse: ', approveResponse);
    // This is incomplete ToDo
  }, [approveResponse]);

  const hoverButton = (
    id: number,
    text: string,
    icon: string,
    onPress?: () => void
  ) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 4,
        paddingTop: 8,
        paddingBottom: 8,
        paddingRight: 12,
        paddingLeft: 12,
        marginRight: 6,
        marginLeft: 6,
        borderWidth: 1,
        backgroundColor:
          id === hoverId ? colors.steelBlue.opacity10 : 'transparent',
        borderColor:
          id === hoverId ? colors.steelBlue.opacity50 : 'transparent',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setHoverId(id)}
      onMouseLeave={() => setHoverId(-1)}
      onClick={onPress}
    >
      <CustomSvg svg={icon} colors={{ fill: theme.filter.highlight }} />
      <Text
        style={{
          ...theme.fontConfig.regular,
          fontSize: 16,
          color: theme.filter.highlight,
          lineHeight: 21,
          marginLeft: 8,
        }}
      >
        {text}
      </Text>
    </div>
  );

  const actionButton = (
    text: string,
    backgroundColor: string,
    disabled: boolean,
    onPress?: () => void,
    isLoading?: boolean
  ) => (
    <TouchableOpacity
      style={{
        backgroundColor: disabled
          ? theme.disabledButton.background
          : backgroundColor,
        ...styles.button,
      }}
      disabled={disabled || isLoading}
      onPress={onPress}
    >
      {isLoading ? (
        <LoadingSpinner size={'small'} color={colors.white.color} />
      ) : (
        <>
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: disabled ? theme.disabledButton.text : colors.white.color,
            }}
          >
            {text}
          </Text>
          <Icon
            type="material"
            name="check-circle"
            color={disabled ? theme.disabledButton.text : colors.white.color}
            size={16}
            style={{ marginLeft: 8 }}
          />
        </>
      )}
    </TouchableOpacity>
  );

  const renderRightContents = () => {
    switch (status) {
      case 'SUBMITTED':
      case 'APPROVED BY CFA':
        return (
          <View style={styles.row}>
            {hoverButton(0, 'Download', SVGS.Download)}
            {hoverButton(1, 'Print', SVGS.Download)}
          </View>
        );
      case 'DRAFT':
        return isNew ? (
          actionButton(
            'Create Return',
            colors.steelBlue.color,
            isEmpty,
            onCreate,
            createResponse?.isLoading
          )
        ) : isEdit ? (
          actionButton(
            'Save Changes',
            colors.steelBlue.color,
            false,
            onCreate,
            createResponse?.isLoading
          )
        ) : (
          <View style={styles.row}>
            {hoverButton(0, 'Delete', SVGS.DeleteIcon, () =>
              setDeleteWarning(true)
            )}
            <View style={styles.vDivider} />
            {hoverButton(
              1,
              'Edit',
              SVGS.CreateIcon,
              () => setIsEdit && setIsEdit(true)
            )}
            {actionButton(
              'Submit Return',
              colors.apple.color,
              false,
              onSubmit,
              submitResponse?.isLoading
            )}
          </View>
        );
      case 'DETAILS':
        return (
          <View style={styles.row}>
            {hoverButton(0, 'Download', SVGS.Download)}
            {hoverButton(1, 'Print', SVGS.CreateIcon)}
          </View>
        );
      case 'WAITING FOR APPROVAL':
        return actionButton(
          'Approve Return',
          colors.middleGreen.color,
          false,
          onApprove,
          approveResponse?.isLoading
        );
      default:
        return null;
    }
  };

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      default:
        return status;
    }
  };

  return (
    <>
      <View
        style={[
          {
            backgroundColor: theme.table.linearGradient.primary,
          },
          styles.container,
        ]}
      >
        <View style={[styles.row, { marginLeft: 12 }]}>
          <TouchableOpacity style={styles.row} onPress={goBack}>
            <Icon
              type={'entypo'}
              name={'chevron-thin-left'}
              color={theme.text.primary}
              size={16}
              style={{ marginRight: 12 }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                ...theme.fontConfig.regular,
              }}
            >
              {refNumber ?? '-'}
            </Text>
          </TouchableOpacity>
          <View style={{ marginHorizontal: 10 }}>
            <OrderStatusTags
              orderStatus={getStatus(status ?? '')}
              inList={false}
            />
          </View>
        </View>
        {renderRightContents()}
      </View>
      <DeleteWarningModal
        open={deleteWarning}
        warningMessage={
          <Text>
            Return order creation will be discarded. Are you sure you would like
            to proceed?
          </Text>
        }
        deleteHandler={onDelete}
        onClose={() => setDeleteWarning(false)}
        isLoading={deleteResponse?.isLoading}
      />
      <SuccessModal
        open={openSuccessModal}
        onClose={() => setOpenSuccessModal(false)}
        buttonText="Go to Returns"
        onButtonPress={() => {
          setOpenSuccessModal(false);
          goBack();
        }}
        successMessage={
          <>
            <Text
              style={{
                ...theme.fontConfig.regular,
                fontSize: 16,
                color: theme.text.primary,
                paddingBottom: 5,
              }}
            >
              Return has been created and submitted successfully.
            </Text>
            <Text
              style={{
                ...theme.fontConfig.regular,
                fontSize: 16,
                color: theme.text.primary,
                paddingTop: 5,
              }}
            >
              Return Order ID{' '}
              <Text
                style={{
                  color: colors.steelBlue.color,
                  textDecorationLine: 'underline',
                }}
              >
                #{submitResponse?.data?.refOrderNumber}
              </Text>
            </Text>
          </>
        }
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    marginVertical: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 58,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: 160,
    justifyContent: 'center',
  },
  vDivider: {
    width: 1,
    height: 20,
    alignSelf: 'center',
    backgroundColor: colors.grey.color,
  },
});

export default ReturnDetailsHeader;
