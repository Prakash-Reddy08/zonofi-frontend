import { SVGS } from '@zonofi/commerce-design-system';
import {
  CategoryEnum,
  CustomSvg,
  ErrorVariants,
  LoadingSpinner,
  ThemeContext,
  colors,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_ROUTES_VARIABLES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  OrderStatusTags
} from '@zonofi/shared';
import React, { useContext, useState, useEffect, useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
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
  updateSelectedCustomerDetails,
  getNavigateFunctions,
  CreateReturnRequest,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import DeleteWarningModal from '../delete-warning-modal/delete-warning-modal';
import SuccessModal from '../success-modal/success-modal';
import ConfirmationModal from '../confirmation-modal/confirmation-modal';
import _ from 'lodash';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import { downloadReturnOrder } from '../download-return-order/download-return-order';
import { useNavigate } from 'react-router-dom';
import { ProtectedTouchableOpacity } from '@zonofi/seller-design-system';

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
  headDivisionId?: string;
  category?: string;
  returnLines?: CreateReturnData[];
  customerId?: string;
  updateDetails?: (val: Partial<FetchReturnOrderDetailsResponse>) => void;
  updateLines?: (val: ReturnOrderLine[]) => void;
  userType?: string;
  skuCount?: number;
  getReturnDetails?: () => void;
  lrNumber: string;
  lrDate: string;
  noOfBoxes: number;
  vehicleDetails: string;
  goodsReceivedDate: string;
  setLRError?: (value: boolean) => void;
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
  headDivisionId = '',
  category = '',
  returnLines = [],
  customerId,
  updateDetails,
  skuCount,
  updateLines,
  userType,
  getReturnDetails,
  lrDate,
  lrNumber,
  noOfBoxes,
  vehicleDetails,
  goodsReceivedDate,
  setLRError,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const isCfa = selectedPrincipal.isCfa;
  const loggeInUserType = useGetLoggedInUserType();

  const navigate = useNavigate();
  const loggedInUserType = useGetLoggedInUserType();
  const selectedPrincipalName = selectedPrincipal.spaceName;
  const isUserPermittedToUpdateReturns = useGetIsUserPermitted(['claim_write']);

  const [hoverId, setHoverId] = useState(-1);
  const [deleteWarning, setDeleteWarning] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    message: string;
    function: () => void;
  }>({ message: '', function: () => setOpenConfirmationModal(false) });

  const [createReturn, createResponse] = useCreateReturnMutation();
  const [deleteReturn, deleteResponse] = useDeleteReturnMutation();
  const [submitReturn, submitResponse] = useSubmitReturnByCustomerMutation();
  const [updateReturn, updateResponse] = useUpdateReturnMutation();

  const disableDownload =
    (loggeInUserType === 'principal' && status === 'SUBMITTED') ||
    (loggeInUserType === 'distributor' && status === 'DRAFT') ||
    !skuCount;

  const returnId = useMemo(
    () => createResponse?.data?.returnOrder?.id || id || 0,
    [createResponse?.data?.returnOrder?.id, id]
  );

  const refOrderNumber = useMemo(
    () => refNumber || createResponse?.data?.returnOrder?.refOrderNumber || '-',
    [createResponse?.data?.returnOrder?.refOrderNumber, refNumber]
  );

  const isSubmitReturnDisabled = (returnLines: any) => {
    return !returnLines.find((item: any) => item.productVariant.id);
  };

  const hasDuplicates = () => {
    if (!isCfa) {
      return false;
    }
    const onlyMappedLines = returnLines.filter(
      (line) => line?.selectedBatch?.id !== ''
    );
    let temp: CreateReturnData[] = [];
    onlyMappedLines?.forEach((item) => {
      const { status, returnType, selectedBatch, deleted } = item;
      const found = temp?.filter(
        (x) =>
          !deleted &&
          x.selectedBatch.id === selectedBatch.id &&
          x.status === status &&
          x.returnType === returnType
      );
      if (found?.length === 0) {
        temp = [...temp, item];
      }
    });
    return temp.length !== onlyMappedLines.length;
  };

  const disableButton =
    _.isEmpty(returnLines) ||
    returnLines.every((x) => x.deleted) ||
    returnLines.some((x) => !x.deleted && x.quantity === 0) ||
    hasDuplicates();

  const apiErrorHandler = (APIResponse: any) => {
    if (typeof (APIResponse.error as any)?.data?.message?.error === 'string') {
      dispatch(
        showToast({
          message: (APIResponse.error as any)?.data?.message?.error,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    } else {
      dispatch(
        showToast({
          message: 'Something went wrong!',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  };

  const onUpdate = (status: string) => {
    const lines = returnLines
      ?.filter((x) => (status === 'APPROVED' ? x : x.edited === true))
      ?.map((item) => {
        let temp: UpdateReturnLine = {
          quantity: item?.quantity || 0,
          returnType:
            item?.returnType ||
            (item.selectedBatch.category === 'Expired' ? 'IP' : 'NS'),
          status: ['ACCEPTED', 'REJECTED'].includes(item.status || '')
            ? item.status || ''
            : item.selectedBatch.category === 'Expired'
            ? 'ACCEPTED'
            : 'REJECTED',
          category:
            item?.selectedBatch?.category === 'Expired'
              ? CategoryEnum.Expired
              : CategoryEnum.NotExpired,
          batchCode: item.selectedBatch?.batchCode,
          productVariantId: item?.productVariant.id,
          batchId: item.selectedBatch.id,
          invoiceNumber: item?.selectedInvoice?.invoiceNumber,
          comments: item?.comments,
        };
        if (item.returnOrderLineId) {
          temp = { ...temp, returnOrderLineId: item.returnOrderLineId };
        }
        return temp;
      });
    const newLines = lines.filter((x) => !x.returnOrderLineId);
    const oldLines = lines.filter((x) => x.returnOrderLineId);

    const allEditedLines = [...newLines, ...oldLines];

    let returnCategoryShortForm = category;
    Object.entries(CategoryEnum).forEach(([k, v]) => {
      if (_.startCase(_.camelCase(k)) === category) {
        returnCategoryShortForm = v;
      }
    });

    if (status === 'APPROVED' || status === 'IN_REVIEW') {
      updateReturn({
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        customerId: customerId || selectedCustomer?.id,
        status: status,
        returnOrderId: returnId,
        headDivisionId: headDivisionId,
        importSource: importSource,
        lines:
          status === 'APPROVED'
            ? lines
            : allEditedLines.length > 0
            ? allEditedLines
            : [],
        lrNumber: lrNumber,
        lrDate: lrDate,
        noOfBoxes: noOfBoxes,
        vehicleDetails: vehicleDetails,
        goodsReceivedDate: goodsReceivedDate,
        category: returnCategoryShortForm,
      });
    } else {
      setIsEdit && setIsEdit(false);
      dispatch(
        updateSelectedCustomerDetails({
          id: '',
          name: '',
          senderWorkspaceId: '',
        })
      );
    }
    setLRError && setLRError(false);
  };

  const onCreate = () => {
    const lines = returnLines?.map((item) => {
      let temp: CreateReturnLine = {
        productVariantId: item?.productVariant.id,
        invoiceId: item?.selectedInvoice?.invoiceId,
        batchId: item?.selectedBatch?.id,
        batchCode: item?.selectedBatch?.batchCode,
        quantity: item?.quantity || 0,
        invoiceNumber: item?.selectedInvoice?.invoiceNumber,
        category:
          item?.selectedBatch?.category === 'Expired'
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
    const newLines = lines.filter((x) => !x.returnOrderLineId);
    const oldLines = lines.filter((x) => x.returnOrderLineId);
    let returnCategoryShortForm = category;
    Object.entries(CategoryEnum).forEach(([k, v]) => {
      if (_.startCase(_.camelCase(k)) === category) {
        returnCategoryShortForm = v;
      }
    });
    let payload: CreateReturnRequest = {
      sellerWorkspace: selectedPrincipal?.sellerId,
      customerId: selectedCustomer?.id || selectedPrincipal?.inviteId,
      importSource: importSource,
      orderPlacedAt: moment().format('YYYY/MM/DD'),
      lines: [...newLines, ...oldLines],
      headDivisionId: headDivisionId,
      lrNumber: lrNumber,
      lrDate: lrDate,
      noOfBoxes: noOfBoxes,
      vehicleDetails: vehicleDetails,
      goodsReceivedDate: goodsReceivedDate,
      category: returnCategoryShortForm,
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

  const onDownload = () => {
    downloadReturnOrder({
      workspaceId: selectedPrincipal.sellerId,
      returnOrderId: String(returnId),
      customerId:
        customerId || selectedCustomer?.id || selectedPrincipal?.inviteId,
      fileName: refOrderNumber,
    });
  };

  useEffect(() => {
    if (submitResponse.isSuccess && submitResponse.data) {
      updateLines && updateLines(submitResponse.data?.returnOrder?.lines);
      updateDetails && updateDetails(submitResponse.data?.returnOrder);
      setOpenSuccessModal(true);
    } else if (submitResponse.isError) {
      apiErrorHandler(submitResponse);
    }
  }, [submitResponse]);

  useEffect(() => {
    if (updateResponse.isSuccess && updateResponse.data) {
      setIsEdit && setIsEdit(false);
      dispatch(
        updateSelectedCustomerDetails({
          id: '',
          name: '',
          senderWorkspaceId: '',
        })
      );
      if (updateResponse?.data?.returnOrder?.status === 'APPROVED') {
        dispatch(
          showToast({
            message: `Return ${updateResponse?.data?.returnOrder?.refOrderNumber?.toString()} approved successfully!`,
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
        goBack();
      } else if (updateResponse?.data?.returnOrder?.status === 'REJECTED') {
        goBack();
      } else {
        getReturnDetails && getReturnDetails();
      }
    } else if (updateResponse.isError) {
      if (
        (updateResponse?.error as any)?.data?.message?.error &&
        (updateResponse?.error as any)?.data?.message?.error?.includes(
          'mandatory'
        )
      ) {
        setIsEdit && setIsEdit(true);
        setLRError && setLRError(true);
      } else {
        apiErrorHandler(updateResponse);
      }
    }
  }, [updateResponse]);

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
      apiErrorHandler(deleteResponse);
    }
  }, [deleteResponse]);

  useEffect(() => {
    if (createResponse.isSuccess && createResponse.data) {
      updateLines && updateLines(createResponse.data?.returnOrder?.lines);
      updateDetails && updateDetails(createResponse.data?.returnOrder);
      setIsEdit && setIsEdit(false);
      const id = createResponse.data.returnOrder.id;
      if (loggedInUserType === 'distributor') {
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS.method(
            createResponse.data.returnOrder.id,
            selectedPrincipalName
          )
        );
      } else if (loggedInUserType === 'principal') {
        navigate(
          `${PRINCIPAL_COMMERCE_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(
            id
          )}?customerId=${customerId}`
        );
      } else {
        navigate(
          `${CFA_COMMERCE_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(
            id
          )}?customerId=${customerId || selectedCustomer?.id}`
        );
      }
    } else if (createResponse.isError) {
      apiErrorHandler(createResponse);
    }
  }, [createResponse]);

  const hoverButton = (
    id: number,
    text: string,
    icon: string,
    onPress?: () => void,
    disabled?: boolean
  ) => {
    if (!isUserPermittedToUpdateReturns && text !== 'Download') {
      return null;
    }

    return (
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
          opacity: disabled ? 0.3 : 1,
          backgroundColor:
            id === hoverId ? colors.steelBlue.opacity10 : 'transparent',
          borderColor:
            id === hoverId ? colors.steelBlue.opacity50 : 'transparent',
          cursor: disabled ? 'default' : 'pointer',
        }}
        onMouseEnter={() => setHoverId(id)}
        onMouseLeave={() => setHoverId(-1)}
        onClick={disabled ? () => null : onPress}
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
  };

  const actionButton = (
    text: string,
    backgroundColor: string,
    disabled: boolean,
    onPress?: () => void,
    isLoading?: boolean
  ) => (
    <ProtectedTouchableOpacity
      permissions={['claim_write']}
      children={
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
                  color: disabled
                    ? theme.disabledButton.text
                    : colors.white.color,
                }}
              >
                {text}
              </Text>
              <Icon
                type="material"
                name="check-circle"
                color={
                  disabled ? theme.disabledButton.text : colors.white.color
                }
                size={16}
                style={{ marginLeft: 8 }}
              />
            </>
          )}
        </TouchableOpacity>
      }
    />
  );

  const rightButtons = (returnLines: any) => {
    const defaultButtons = (
      <>
        {hoverButton(0, 'Download', SVGS.Download, onDownload, disableDownload)}
        {/* {hoverButton(1, 'Print', SVGS.CreateIcon)} */}
      </>
    );

    switch (loggeInUserType) {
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
                {hoverButton(
                  0,
                  'Download',
                  SVGS.Download,
                  onDownload,
                  disableDownload
                )}
                {/* {hoverButton(1, 'Print', SVGS.Download)} */}
                {userType === 'CFA' ? (
                  <>
                    {hoverButton(1, 'Delete', SVGS.DeleteIcon, () =>
                      setDeleteWarning(true)
                    )}
                    {isUserPermittedToUpdateReturns && (
                      <View style={styles.vDivider} />
                    )}
                  </>
                ) : null}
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
                  () => onConfirmation('approve'),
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
                {isUserPermittedToUpdateReturns && (
                  <View style={styles.vDivider} />
                )}{' '}
                {hoverButton(
                  1,
                  'Edit',
                  SVGS.CreateIcon,
                  () => setIsEdit && setIsEdit(true)
                )}
                {actionButton(
                  'Submit Return',
                  colors.apple.color,
                  isSubmitReturnDisabled(returnLines),
                  () => onConfirmation('submit'),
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

  const onConfirmation = (type: string) => {
    switch (type) {
      case 'goBack':
        setConfirmation({
          message: `Return order will not be saved as draft. Are you sure you want to go back?`,
          function: goBack,
        });
        break;
      case 'submit':
        setConfirmation({
          message: `Do you want to create a RO for products with mapped batch?`,
          function: onSubmit,
        });
        break;
      case 'approve':
        setConfirmation({
          message: `Do you want to approve the RO #${refOrderNumber}?`,
          function: () => onUpdate('APPROVED'),
        });
        break;
      default:
        break;
    }
    setOpenConfirmationModal(true);
  };

  const onBackPress = () => {
    dispatch(
      updateSelectedCustomerDetails({
        id: '',
        name: '',
        senderWorkspaceId: '',
      })
    );
    if (
      returnId === 0 &&
      !_.isEmpty(returnLines) &&
      !returnLines?.some((x) => x?.quantity === 0)
    ) {
      onConfirmation('goBack');
    } else if (
      returnId === 0 &&
      !_.isEmpty(returnLines) &&
      returnLines?.some((x) => x?.quantity === 0)
    ) {
      onConfirmation('goBack');
    } else {
      goBack();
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
        <View style={styles.row}>{rightButtons(returnLines)} </View>
      </View>
      <ConfirmationModal
        open={openConfirmationModal}
        onClose={() => setOpenConfirmationModal(false)}
        onCheckout={() => {
          setOpenConfirmationModal(false);
          confirmation?.function();
        }}
        isLoading={false}
        confirmMessage={<Text>{confirmation?.message}</Text>}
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
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 58,
    maxWidth: '110vw'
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
