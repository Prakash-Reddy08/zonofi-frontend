import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  APP_TYPE,
  dispatch,
  ErrorVariants,
  getAppType,
  getWorkspaceId,
  PaymentDetailsMap,
  showToast,
  useAppSelector,
  useLazyDeleteDocumentQuery,
} from '@zonofi/zono-money-store';
import { PaymentFieldKeys, PaymentModeType } from '../../../constants';
import { defaultPaymentDetails, paymentTypeFields } from '../../constant';
import { SVGS } from '../../../assets';
import { FileUploadOutput } from '@zonofi/common/types/interface';
import { getDocumentAsync } from '../../../helper';
import { useParseImageFile } from './use-parse-image';
import { useSavePayment } from './use-save-payment';
import { useParams } from 'react-router-dom';
import { PaymentInputField } from '../../payment-input';
import { MediaActiveModal } from '../../../types';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
export interface UsePaymentEditHandlersProps {
  paymentDetails: PaymentDetailsMap;
  setPaymentDetails: React.Dispatch<React.SetStateAction<PaymentDetailsMap>>;
  paymentState: {
    paymentMode: PaymentModeType | null;
    paymentType: string;
  };
  setPaymentState: React.Dispatch<
    React.SetStateAction<{
      paymentMode: PaymentModeType | null;
      paymentType: string;
    }>
  >;
  uploadedMedia: FileUploadOutput[];
  setUploadedMedia: React.Dispatch<React.SetStateAction<FileUploadOutput[]>>;
}

export const usePaymentEditHandlers = ({
  paymentDetails,
  setPaymentDetails,
  paymentState,
  setPaymentState,
  uploadedMedia,
  setUploadedMedia,
}: UsePaymentEditHandlersProps) => {
  const { paymentId = '', customerId = '' } = useParams();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const appType = useAppSelector(getAppType);
  const [deleteFile] = useLazyDeleteDocumentQuery();

  const [selectedMedia, setSelectedMedia] = useState<
    FileUploadOutput | undefined
  >(undefined);

  const [activeModal, setActiveModal] = useState<MediaActiveModal>('NONE');

  const [imageParseState, setImageParseState] = useState<{
    shouldParseImage: boolean;
    imageIdToParse?: number;
  }>({
    shouldParseImage: false,
    imageIdToParse: undefined,
  });

  const [saveLoader, setSaveLoader] = useState(false);

  const { parseImageFile } = useParseImageFile({
    selectedMedia,
    setPaymentState,
    setImageParseState,
    uploadedMedia,
  });

  const { onSavePayment } = useSavePayment({
    paymentDetails,
    paymentId,
    isOfflineUpdate: Boolean(customerId),
    paymentType: paymentState?.paymentType,
    uploadedMedia,
    setSaveLoader,
  });

  const parseId = useMemo(
    () => imageParseState?.imageIdToParse,
    [imageParseState]
  );

  const onParsePress = () => {
    if (!selectedMedia) return;
    setImageParseState((p) => ({ ...p, shouldParseImage: true }));
    setActiveModal('NONE');
  };

  const onMediaPress = (media: FileUploadOutput) => {
    if (appType === APP_TYPE.SELLER_HUB) {
      setSelectedMedia(media);
      setImageParseState((p) => ({ ...p, shouldParseImage: true }));
    }
  };

  const onThreeDotPress = (media: FileUploadOutput) => {
    setSelectedMedia(media);
    setImageParseState((p) => ({ ...p, shouldParseImage: false }));
    setActiveModal('MEDIA_ACTIONS');
  };

  const handleFileSelect = async (type: 'gallery' | 'camera') => {
    const result = await getDocumentAsync({
      type: 'image/*',
      multiple: false,
      source: type,
    });

    if (result?.type === 'success' && result.output?.length) {
      const file = result.output[0];
      if (file.size && file.size > MAX_FILE_SIZE) {
        dispatch(
          showToast({
            message: 'File size should be less than 5MB',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );

        setActiveModal('NONE');
        return;
      }

      const newMedia: FileUploadOutput = {
        uri: file.uri,
        name: file.name,
        file: file.file as unknown as File,
        lastModified: file.lastModified,
        size: file.size,
        data: file.data,
      };

      setUploadedMedia((prev) => [...prev, newMedia]);
    }
    setActiveModal('NONE');
  };

  const onDeletePress = async (media: FileUploadOutput) => {
    if (!selectedMedia) return;

    try {
      setUploadedMedia((prev) =>
        prev.filter((item) => item.lastModified !== selectedMedia.lastModified)
      );
      if ((media?.uri as string)?.startsWith('https://')) {
        const fileNameParts = media.name.split('/');
        const sequenceNo = fileNameParts[0];
        await deleteFile({
          workspaceId: sellerWorkspaceId,
          documentType: 'payment',
          subType: 'transactions',
          entityId: paymentId as string,
          sequenceNo: sequenceNo,
        });
      }
      if (media.lastModified === parseId) {
        setPaymentState((prev) => ({
          ...prev,
          selectedPaymentMode: null,
        }));
        setPaymentDetails(
          defaultPaymentDetails.reduce((acc, field) => {
            acc[field.key] = '';
            return acc;
          }, {} as PaymentDetailsMap)
        );
      }
      setActiveModal('NONE');

      dispatch(
        showToast({
          message: 'Attachment deleted successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } catch {
      dispatch(
        showToast({
          message: 'Failed to Delete Attachment',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  };

  const mediaActions = [
    {
      icon: SVGS.ViewImage,
      text: 'View Image',
      textClass: 'text-black',
      onPress: () => setActiveModal('IMAGE_PREVIEW'),
    },
    ...(appType === APP_TYPE.SELLER_HUB
      ? [
          {
            icon: SVGS.ParseIcon,
            text: 'Parse',
            textClass: 'text-black',
            onPress: onParsePress,
          },
        ]
      : []),
    {
      icon: SVGS.DeleteIcon,
      text: 'Delete',
      textClass: 'text-red',
      onPress: onDeletePress,
    },
  ];

  const uploadMediaActions = [
    {
      icon: SVGS.ImageFrame,
      text: 'Choose from Photos',
      textClass: 'text-black',
      onPress: () => {
        handleFileSelect('gallery');
      },
    },
    {
      icon: SVGS.CameraIcon,
      text: 'Take Photo',
      textClass: 'text-black',
      onPress: () => {
        handleFileSelect('camera');
      },
    },
  ];

  const handleFieldChange = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (key: string, value: any) => {
      setPaymentDetails((prev) => {
        const updated = { ...prev, [key]: value };
        if (key === PaymentFieldKeys.PAYMENT_MODE) {
          const mode = value as PaymentModeType;
          const newModeFields = paymentTypeFields[mode] || [];
          const updatedDetails: PaymentDetailsMap = {};
          [...defaultPaymentDetails, ...newModeFields].forEach((field) => {
            updatedDetails[field.key] = updated[field.key] ?? '';
          });

          return {
            ...updatedDetails,
            tempId: prev.tempId,
          };
        }
        return updated;
      });

      if (key === PaymentFieldKeys.PAYMENT_MODE) {
        setPaymentState((prev) => ({
          ...prev,
          paymentMode: value as PaymentModeType,
        }));
        setPaymentDetails((prev) => ({
          ...prev,
          paymentRefCode: String(Date.now()),
        }));
      }
    },
    [paymentTypeFields]
  );

  const renderPaymentFields = useMemo(() => {
    const defaultFields = [...defaultPaymentDetails];
    const selectedMode = paymentState?.paymentMode ?? '';

    const selectedModeFields = selectedMode
      ? paymentTypeFields[selectedMode as PaymentModeType]
      : [];

    const paymentModeFields = Array.isArray(selectedModeFields)
      ? [...selectedModeFields]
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
      <div key={`${field.key}-${index}`}>
        <PaymentInputField
          field={field}
          value={paymentDetails[field.key]}
          onChange={handleFieldChange}
          index={index}
        />
      </div>
    ));
  }, [paymentState.paymentMode, paymentDetails, handleFieldChange]);

  useEffect(() => {
    if (imageParseState.shouldParseImage && selectedMedia) {
      parseImageFile(selectedMedia);
    }
  }, [imageParseState.shouldParseImage, selectedMedia]);

  return {
    selectedMedia,
    activeModal,
    setActiveModal,
    onMediaPress,
    onThreeDotPress,
    mediaActions,
    uploadMediaActions,
    imageParseState,
    renderPaymentFields,
    saveLoader,
    onSavePayment,
  };
};
