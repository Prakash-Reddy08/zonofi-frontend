import { useCallback, useEffect, useMemo, useState } from 'react';
import { PaymentFieldKeys, PaymentModeType } from '../../../constants';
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
import { defaultPaymentDetails, paymentTypeFields } from '../../constant';
import { SVGS } from '../../../assets';
import { FileUploadOutput } from '@zonofi/common/types/interface';
import { getDocumentAsync } from '../../../helper';
import { useParseImageFile } from './use-parse-image';
import { useSavePayment } from './use-save-payment';
import { useParams } from 'react-router-dom';
import { PaymentInputField } from '../../payment-input';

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
  const apptype = useAppSelector(getAppType);

  const [deleteFile] = useLazyDeleteDocumentQuery();

  const [selectedMedia, setSelectedMedia] = useState<FileUploadOutput>();

  const [actionModalState, setActionModalState] = useState({
    isActionOptionsVisible: false,
    isImagePreviewVisible: false,
  });

  const [mediaModalVisibility, setMediaModalVisibility] = useState({
    isMediaActionsVisible: false,
    isMediaUploadVisible: false,
  });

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
    paymentDetails: paymentDetails || ({} as PaymentDetailsMap),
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

  const handleFileSelect = async (type: 'gallery' | 'camera') => {
    const result = await getDocumentAsync({
      type: 'image/*',
      multiple: false,
      source: type,
    });

    if (result?.type === 'success' && result.output?.length) {
      processFiles(result.output);
    }
    setMediaModalVisibility((prev) => ({
      ...prev,
      isMediaUploadVisible: false,
    }));
  };

  const processFiles = (files: FileUploadOutput[]) => {
    if (files?.[0]) {
      const file = files[0];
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
    setMediaModalVisibility((prev) => ({
      ...prev,
      isMediaUploadVisible: false,
    }));
  };

  const onMediaPress = (media: FileUploadOutput) => {
    if (apptype === APP_TYPE.SELLER_HUB) {
      setSelectedMedia(media);
      setImageParseState((prev) => ({
        ...prev,
        shouldParseImage: true,
      }));
    }
  };

  const onParsePress = (media: FileUploadOutput) => {
    setSelectedMedia(media);
    setImageParseState((prev) => ({
      ...prev,
      shouldParseImage: true,
    }));
    setMediaModalVisibility((prev) => ({
      ...prev,
      isMediaActionsVisible: false,
    }));
  };

  const mediaAction = [
    {
      icon: SVGS.ViewImage,
      text: 'View Image',
      textClass: 'text-black',
      onPress: () => {
        setActionModalState({
          isActionOptionsVisible: false,
          isImagePreviewVisible: true,
        });
      },
    },
    ...(apptype === APP_TYPE.SELLER_HUB
      ? [
          {
            icon: SVGS.ParseIcon,
            text: 'Parse',
            textClass: 'text-black',
            onPress: () => onParsePress?.(selectedMedia as FileUploadOutput),
          },
        ]
      : []),
    {
      icon: SVGS.DeleteIcon,
      text: 'Delete',
      textClass: 'text-red',
      onPress: () => onDeletePress?.(selectedMedia as FileUploadOutput),
    },
  ];

  const uploadMediaAction = [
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

  const onDeletePress = async (media: FileUploadOutput) => {
    try {
      const updatedMediaList = uploadedMedia.filter(
        (item) => item.lastModified !== media.lastModified
      );
      setUploadedMedia(updatedMediaList);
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
      setMediaModalVisibility((prev) => ({
        ...prev,
        isMediaActionsVisible: false,
      }));

      dispatch(
        showToast({
          message: 'Attachment deleted successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } catch (error) {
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

  const onThreeDotPress = (item: FileUploadOutput) => {
    setSelectedMedia(item);
    setImageParseState((prev) => ({
      ...prev,
      shouldParseImage: false,
    }));
    setMediaModalVisibility((prev) => ({
      ...prev,
      isMediaActionsVisible: true,
    }));
    setActionModalState({
      isActionOptionsVisible: true,
      isImagePreviewVisible: false,
    });
  };

  return {
    handleFieldChange,
    handleFileSelect,
    onMediaPress,
    uploadMediaAction,
    mediaAction,
    selectedMedia,
    paymentId,
    setMediaModalVisibility,
    saveLoader,
    onSavePayment,
    parseImageFile,
    mediaModalVisibility,
    actionModalState,
    imageParseState,
    renderPaymentFields,
    onThreeDotPress,
  };
};
