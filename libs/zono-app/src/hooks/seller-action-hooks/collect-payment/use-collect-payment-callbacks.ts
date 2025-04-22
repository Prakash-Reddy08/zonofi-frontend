import { RefObject, useCallback } from 'react';
import moment from 'moment';
import {
  CollectMediaItem,
  CollectPaymentModalRef,
  MediaFileState,
  MediaState,
  PaymentDataState,
  PaymentDetailValue,
  PaymentDetailsState,
  PaymentFieldKeys,
  PaymentModeType,
} from '../../../types';
import { Strings } from '../../../constants';
import { formatTo12Hour } from '../../../helpers';
import {
  ErrorVariants,
  dispatch,
  getWorkspace,
  showToast,
  store,
  useLazyDeleteDocumentQuery,
} from '@zonofi/seller-rtk-store';
import { defaultPaymentDetails } from '../../../seller-action-stack';
import { isEmpty } from 'lodash';

interface useCollectPaymentCallabcksProps {
  paymentDetails: PaymentDetailsState;
  setPaymentDetails: React.Dispatch<React.SetStateAction<PaymentDetailsState>>;
  setPaymentState: React.Dispatch<React.SetStateAction<PaymentDataState>>;
  setMediaState: React.Dispatch<React.SetStateAction<MediaState>>;
  setMediaFileState: React.Dispatch<React.SetStateAction<MediaFileState>>;
  parsePaymentFile: () => Promise<void>;
  setPickerState: React.Dispatch<
    React.SetStateAction<{ datePicker: boolean; timePicker: boolean }>
  >;
  collectPaymentModalRef: RefObject<CollectPaymentModalRef>;
  mediaFileState: MediaFileState;
  payment_Id?: string;
}

export const useCollectPaymentCallabcks = ({
  paymentDetails,
  setPickerState,
  setPaymentDetails,
  setPaymentState,
  setMediaFileState,
  setMediaState,
  collectPaymentModalRef,
  mediaFileState,
  parsePaymentFile,
  payment_Id = '',
}: useCollectPaymentCallabcksProps) => {
  const workspace = getWorkspace(store.getState());
  const { spaceName = '', id: workspaceId } = workspace || {};
  const [deleteFile] = useLazyDeleteDocumentQuery();

  const onDismissDateTime = useCallback(() => {
    setPickerState((prev) => ({
      ...prev,
      datePicker: false,
      timePicker: false,
    }));
  }, []);

  const handleValueChange = useCallback(
    (fieldName: string, value: PaymentDetailValue) => {
      setPaymentDetails((prev) => ({
        ...prev,
        [fieldName]: value,
      }));

      if (fieldName === PaymentFieldKeys.PAYMENT_MODE) {
        setPaymentState((prev) => ({
          ...prev,
          selectedPaymentMode: value as PaymentModeType,
        }));
        if (isEmpty(paymentDetails?.paymentRefCode)) {
          const prefix = spaceName.slice(0, 3).toUpperCase();
          const timestamp = String(Date.now()).slice(0, 10);
          setPaymentDetails((prev) => ({
            ...prev,
            paymentRefCode: `${prefix}${timestamp}`,
          }));
        }
      }
    },
    [paymentDetails?.paymentRefCode]
  );

  const handleUploadPic = useCallback((files: CollectMediaItem[]) => {
    if (files.length > 0) {
      setMediaState((prevState) => {
        if (prevState.files.length + files.length > 7) {
          return {
            ...prevState,
            error: Strings.MAX_FILES_ALLOWED,
          };
        }
        return {
          files: [...prevState.files, ...files],
          error: '',
        };
      });
    }
    collectPaymentModalRef.current?.closeUploadModal();
  }, []);

  const onConfirmDateTime = useCallback(
    (params: any, type: string) => {
      onDismissDateTime();
      let key = '';
      let value = '';

      if (type === 'date') {
        key = PaymentFieldKeys.PAYMENT_DATE;
        const formattedDate = new Date(params.date).toISOString();
        value = moment(formattedDate).format('DD/MM/YYYY');
      } else {
        key = PaymentFieldKeys.PAYMENT_TIME;
        const { hours, minutes } = params;
        const timeIn24Hour = `${hours}:${
          minutes < 10 ? `0${minutes}` : minutes
        }`;
        value = formatTo12Hour(timeIn24Hour);
      }

      handleValueChange(key, value);
    },
    [onDismissDateTime, handleValueChange]
  );
  const onViewImagePress = useCallback(() => {
    if (mediaFileState.selectedFile) {
      collectPaymentModalRef.current?.closeThreeDotModal();
      collectPaymentModalRef.current?.viewImageModal(
        mediaFileState.selectedFile
      );
    }
  }, [mediaFileState.selectedFile]);

  const onParseImagePress = async () => {
    setMediaFileState((prev: MediaFileState) => ({
      ...prev,
      isParsingLoader: true,
      isParse: false,
      isMenuSelection: false,
      parseId: '',
    }));
    collectPaymentModalRef.current?.closeThreeDotModal();
    await parsePaymentFile();
  };

  const onConfirmImageDeletion = useCallback(async () => {
    const { selectedFile, isParse, parseId } = mediaFileState;
    if (!selectedFile) return;

    const cleanupFunc = () => {
      setMediaFileState((prev) => ({
        ...prev,
        selectedFile: null,
        ...(isParse &&
          selectedFile.id === Number(parseId) && {
            isParse: false,
            parseId: '',
          }),
      }));

      collectPaymentModalRef.current?.closeDeleteActionModal();
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.ATTACHMENT_DELETED,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
    };

    // First remove from state
    setMediaState((prevState: MediaState) => ({
      ...prevState,
      files: prevState.files.filter((file) => file.id !== selectedFile.id),
      error: '',
    }));

    if (selectedFile.path.startsWith('https://')) {
      const fileNameParts = selectedFile.name.split('/');
      const sequenceNo = fileNameParts[0];

      await deleteFile({
        workspaceId,
        documentType: 'payment',
        subType: 'transactions',
        entityId: payment_Id,
        sequenceNo: Number(sequenceNo),
      });
    }

    if (selectedFile.id === Number(parseId) && isParse) {
      setPaymentState((prev) => ({
        ...prev,
        selectedPaymentMode: null,
      }));
      setPaymentDetails(
        defaultPaymentDetails?.reduce((acc, field) => {
          acc[field.key] = '';
          return acc;
        }, {} as PaymentDetailsState)
      );
    }
    cleanupFunc();
  }, [mediaFileState.selectedFile, mediaFileState.isParse, payment_Id]);

  const onSelectMediaPress = useCallback((item: CollectMediaItem) => {
    setMediaFileState((prev: MediaFileState) => ({
      ...prev,
      selectedFile: item,
      isParse: false,
      isMenuSelection: false,
    }));
  }, []);

  const onMediaThreeDotPress = useCallback((item: CollectMediaItem) => {
    setMediaFileState((prev: MediaFileState) => ({
      ...prev,
      selectedFile: item,
      isMenuSelection: true,
    }));
    collectPaymentModalRef.current?.filesThreeDotModal();
  }, []);

  return {
    onDismissDateTime,
    handleValueChange,
    handleUploadPic,
    onConfirmDateTime,
    onViewImagePress,
    onParseImagePress,
    onConfirmImageDeletion,
    onSelectMediaPress,
    onMediaThreeDotPress,
  };
};
