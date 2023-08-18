import { SVGS } from '@zonofi/commerce-design-system';
import {
  CategoryEnum,
  CustomSvg,
  ErrorVariants,
  LoadingSpinner,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useState, useEffect, useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import {
  getPrincipalWorkspaceDetails,
  useCreateReturnMutation,
  useAppSelector,
  useDeleteReturnMutation,
  useSubmitReturnByCustomerMutation,
  CreateReturnData,
  dispatch,
  showToast,
  useUpdateReturnMutation,
  getSelectedCustomerDetails,
  CreateReturnLine,
  UpdateReturnLine,
  ReturnOrderLine,
  FetchReturnOrderDetailsResponse,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import DeleteWarningModal from '../delete-warning-modal/delete-warning-modal';
import SuccessModal from '../success-modal/success-modal';
import ConfirmationModal from '../confirmation-modal/confirmation-modal';
import _ from 'lodash';
import {
  getGroupedReturnsData,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface ReturnDetailsHeaderProps {
  id?: number;
  status: string;
  isEdit: boolean;
  setIsEdit?: (val: boolean) => void;
  goBack: () => void;
  importSource?: string;
  refNumber?: string;
  cfaId?: string;
  returnLines?: CreateReturnData[];
  setReturnLines?: (val: CreateReturnData[]) => void;
  customerId?: string;
  updateDetails?: (val: Partial<FetchReturnOrderDetailsResponse>) => void;
}

export const ReturnDetailsHeader: React.FC<ReturnDetailsHeaderProps> = ({
  id,
  status,
  isEdit,
  setIsEdit,
  goBack,
  importSource = 'manual',
  refNumber,
  cfaId = '',
  returnLines = [],
  setReturnLines,
  customerId,
  updateDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const isCfa = selectedPrincipal.isCfa;
  const userType = useGetLoggedInUserType();

  const [hoverId, setHoverId] = useState(-1);
  const [deleteWarning, setDeleteWarning] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);

  const [createReturn, createResponse] = useCreateReturnMutation();
  const [deleteReturn, deleteResponse] = useDeleteReturnMutation();
  const [submitReturn, submitResponse] = useSubmitReturnByCustomerMutation();
  const [updateReturn, updateResponse] = useUpdateReturnMutation();

  const returnId = useMemo(
    () => createResponse?.data?.returnOrder?.id || id || 0,
    [createResponse?.data?.returnOrder?.id, id]
  );

  const refOrderNumber = useMemo(
    () => refNumber || createResponse?.data?.returnOrder?.refOrderNumber || '-',
    [createResponse?.data?.returnOrder?.refOrderNumber, refNumber]
  );

  const disableButton =
    _.isEmpty(returnLines) ||
    returnLines.every((x) => x.deleted) ||
    returnLines.some((x) => !x.deleted && x.quantity === 0);

  const onUpdate = (status: string) => {
    const lines = returnLines
      ?.filter((currReturnLine) => !currReturnLine.isParent)
      ?.map((item) => {
        let temp: UpdateReturnLine = {
          quantity: item?.quantity || 0,
          returnType:
            item?.returnType ||
            (item.selectedBatch.category === 'expired' ? 'IP' : 'NS'),
          status: ['APPROVED', 'REJECTED'].includes(item.status || '')
            ? item.status || ''
            : item.selectedBatch.category === 'expired'
            ? 'APPROVED'
            : 'REJECTED',
          category:
            item?.selectedBatch?.category === 'expired'
              ? CategoryEnum.Expired
              : CategoryEnum.NotExpired,
          batchCode: item.selectedBatch?.batchCode,
          productVariantId: item?.productVariant.id,
          batchId: item.selectedBatch.id,
        };
        if (item.comments?.length) {
          temp = { ...temp, comments: item.comments };
        }
        if (item.returnOrderLineId) {
          temp = { ...temp, returnOrderLineId: item.returnOrderLineId };
        }
        return temp;
      });
    updateReturn({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      customerId: customerId || selectedCustomer?.id,
      status: status,
      returnOrderId: returnId,
      lines: lines,
    });
  };

  const onCreate = () => {
    const lines = returnLines
      ?.filter((item) => !item.isParent)
      .map((item) => {
        let temp: CreateReturnLine = {
          productVariantId: item?.productVariant.id,
          invoiceId: item?.selectedInvoice?.invoiceId,
          batchId: item?.selectedBatch?.id,
          batchCode: item?.selectedBatch?.batchCode,
          quantity: item?.quantity || 0,
          invoiceNumber: item?.selectedInvoice?.invoiceNumber,
          category:
            item?.selectedBatch?.category === 'expired'
              ? CategoryEnum.Expired
              : CategoryEnum.NotExpired,
        };
        temp = item.returnOrderLineId
          ? { ...temp, returnOrderLineId: item.returnOrderLineId }
          : temp;
        if (item.comments?.length) {
          temp = { ...temp, comments: item.comments };
        }
        if (isCfa) {
          temp = { ...temp, returnType: item.returnType, status: item.status };
        }
        return temp;
      });
    let payload: any = {
      sellerWorkspace: selectedPrincipal?.sellerId,
      customerId: selectedCustomer?.id || selectedPrincipal?.inviteId,
      importSource: importSource,
      orderPlacedAt: moment().format('YYYY/MM/DD'),
      lines: lines,
    };
    if (selectedPrincipal?.type === 'P' && !isCfa) {
      payload = { ...payload, cfaId: cfaId };
    }
    if (returnId !== 0) {
      payload = { ...payload, returnOrderId: returnId };
    }
    createReturn(payload);
  };

  const onDelete = () => {
    deleteReturn({
      sellerWorkspace: selectedPrincipal?.sellerId,
      customerId:
        customerId || selectedCustomer?.id || selectedPrincipal?.inviteId,
      cfaId: cfaId,
      returnOrderId: returnId,
    });
  };

  const onSubmit = () => {
    if (returnId !== 0) {
      submitReturn({
        sellerWorkspace: selectedPrincipal.sellerId,
        returnOrderId: returnId,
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
    if (deleteResponse?.data?.success) {
      goBack();
      dispatch(
        showToast({
          message: `${deleteResponse?.data?.message}`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } else if (deleteResponse?.isError) {
      setDeleteWarning(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(deleteResponse?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [deleteResponse]);

  const updateLines = (lines?: ReturnOrderLine[]) => {
    if (lines && setReturnLines) {
      const temp = lines.map((x, i) => {
        let obj: CreateReturnData;
        const length = returnLines.length;
        const reqLine = returnLines.find(
          (line) => line.returnOrderLineId === x.id
        );
        if (reqLine) {
          obj = {
            ...reqLine,
            selectedBatch: {
              id: x.batchId,
              batchCode: x.batchNumber,
              expiryDate: x.expiryDate,
              category: x.category,
              listPrice: x.unitPrice,
            },
            quantity: x.quantity,
            deleted: false,
            returnType: x.returnType,
            status: x.status,
          };
        } else {
          obj = {
            id: length + i,
            returnOrderLineId: x.id,
            selectedBatch: {
              id: x.batchId,
              batchCode: x.batchNumber,
              expiryDate: x.expiryDate,
              category: x.category,
              listPrice: x.unitPrice,
            },
            productVariant: {
              id: x.productVariantId,
              sku: x.productVariant?.sku || '',
              name: x.productVariant?.name || '',
            },
            quantity: x.quantity,
            deleted: false,
            returnType: x.returnType,
            status: x.status,
          };
        }
        if (
          x?.invoiceLineSummary?.invoiceLines &&
          !_.isEmpty(x?.invoiceLineSummary?.invoiceLines)
        ) {
          obj = {
            ...obj,
            selectedInvoice: x?.invoiceLineSummary?.invoiceLines[0],
          };
        }
        return obj;
      });

      setReturnLines(
        getGroupedReturnsData(
          temp.sort(
            (a, b) => (b?.returnOrderLineId || 0) - (a?.returnOrderLineId || 0)
          )
        )
      );
    }
  };

  useEffect(() => {
    if (createResponse.isSuccess && createResponse.data) {
      updateLines(createResponse.data?.returnOrder?.lines);
      updateDetails && updateDetails(createResponse.data?.returnOrder);
      setIsEdit && setIsEdit(false);
    }
  }, [createResponse]);

  useEffect(() => {
    if (updateResponse.isSuccess && updateResponse.data) {
      updateLines(updateResponse.data?.returnOrder?.lines);
      updateDetails && updateDetails(updateResponse.data?.returnOrder);
      setIsEdit && setIsEdit(false);
    }
  }, [updateResponse]);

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

  const rightButtons = () => {
    const defaultButtons = (
      <>
        {hoverButton(0, 'Download', SVGS.Download)}
        {hoverButton(1, 'Print', SVGS.CreateIcon)}
      </>
    );

    switch (userType) {
      case 'cfa':
        switch (status) {
          case 'DRAFT':
            return actionButton(
              'Create Return',
              colors.steelBlue.color,
              disableButton,
              onCreate,
              createResponse?.isLoading
            );
          case 'SUBMITTED':
            return isEdit
              ? actionButton(
                  'Save Changes',
                  colors.steelBlue.color,
                  disableButton,
                  () => onUpdate('IN_REVIEW'),
                  updateResponse?.isLoading
                )
              : hoverButton(
                  0,
                  'Edit',
                  SVGS.CreateIcon,
                  () => setIsEdit && setIsEdit(true)
                );
          case 'IN_REVIEW':
            return isEdit ? (
              actionButton(
                'Save Changes',
                colors.steelBlue.color,
                disableButton,
                () => onUpdate('IN_REVIEW'),
                updateResponse?.isLoading
              )
            ) : (
              <>
                {hoverButton(0, 'Download', SVGS.Download)}
                {hoverButton(1, 'Print', SVGS.Download)}
                {hoverButton(
                  2,
                  'Edit',
                  SVGS.CreateIcon,
                  () => setIsEdit && setIsEdit(true)
                )}
                {actionButton(
                  'Approve Return',
                  colors.middleGreen.color,
                  false,
                  () => onUpdate('APPROVED'),
                  updateResponse?.isLoading
                )}
              </>
            );
          default:
            return defaultButtons;
        }
      case 'distributor':
        switch (status) {
          case 'DRAFT':
            return returnId === 0 ? (
              actionButton(
                'Create Return',
                colors.steelBlue.color,
                disableButton,
                onCreate,
                createResponse?.isLoading
              )
            ) : isEdit ? (
              actionButton(
                'Save Changes',
                colors.steelBlue.color,
                disableButton,
                onCreate,
                createResponse?.isLoading
              )
            ) : (
              <>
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
              </>
            );
          default:
            return defaultButtons;
        }
      default:
        return defaultButtons;
    }
  };

  const onBackPress = () => {
    if (returnId === 0 && !_.isEmpty(returnLines)) {
      setOpenConfirmationModal(true);
    } else {
      goBack();
    }
  };

  const confirmMessage = `Return order will be not be saved as draft. Are you sure you want to go back?`;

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
          <TouchableOpacity style={styles.row} onPress={onBackPress}>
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
              {refOrderNumber}
            </Text>
          </TouchableOpacity>
          <View style={{ marginHorizontal: 10 }}>
            <OrderStatusTags orderStatus={getStatus(status)} inList={false} />
          </View>
        </View>
        <View style={styles.row}>{rightButtons()} </View>
      </View>
      <ConfirmationModal
        open={openConfirmationModal}
        onClose={() => setOpenConfirmationModal(false)}
        onCheckout={goBack}
        isLoading={false}
        confirmMessage={<Text>{confirmMessage}</Text>}
      />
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
                #{refOrderNumber}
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
