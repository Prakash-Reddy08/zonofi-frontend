import { Dispatch, SetStateAction, useCallback, useRef } from 'react';
import { PaymentFieldKeys, PaymentModeType } from '../../../constants';
import {
  getSellerWorkspaceId,
  PaymentDetailsMap,
  useAppSelector,
  useLazyDeleteDocumentQuery,
} from '@zonofi/zono-money-store';
import { defaultPaymentDetails, paymentTypeFields } from '../../constant';
import { SVGS } from '../../../assets';
import { FileUploadOutput } from '@zonofi/common/types/interface';

export interface UsePaymentEditHandlersProps {
  setPaymentState: Dispatch<
    SetStateAction<{
      paymentMode: PaymentModeType | null;
      paymentType: string;
    }>
  >;
  setPaymentDetails: Dispatch<SetStateAction<PaymentDetailsMap>>;
  setUploadedMedia: Dispatch<SetStateAction<FileUploadOutput[]>>;
  setShowUploadActionModal: Dispatch<SetStateAction<boolean>>;
  setSelectedMedia: Dispatch<SetStateAction<FileUploadOutput | undefined>>;
  setParseImage: Dispatch<SetStateAction<boolean>>;
  setShowMediaActionModal: Dispatch<SetStateAction<boolean>>;
  setModalActionState: Dispatch<
    SetStateAction<{
      showActionOption: boolean;
      showImage: boolean;
    }>
  >;
  selectedMedia?: FileUploadOutput;
  uploadedMedia: FileUploadOutput[];
  paymentId: string | undefined;
  parseId: number | undefined;
}

export const usePaymentEditHandlers = ({
  setPaymentState,
  setPaymentDetails,
  setUploadedMedia,
  setShowUploadActionModal,
  setSelectedMedia,
  setParseImage,
  setShowMediaActionModal,
  setModalActionState,
  selectedMedia,
  uploadedMedia,
  paymentId,
  parseId,
}: UsePaymentEditHandlersProps) => {
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const [deleteFile] = useLazyDeleteDocumentQuery();

  const handleFieldChange = useCallback((key: string, value: any) => {
    setPaymentDetails((prev) => {
      const updated = { ...prev, [key]: value };
      if (key === PaymentFieldKeys.PAYMENT_MODE) {
        const mode = value as PaymentModeType;

        const newModeFields = paymentTypeFields[mode] || [];
        const updatedDetails: PaymentDetailsMap = {};

        [...defaultPaymentDetails, ...newModeFields].forEach((field) => {
          updatedDetails[field.key] = updated[field.key] ?? '';
        });

        return updatedDetails;
      }

      return updated;
    });

    if (key === PaymentFieldKeys.PAYMENT_MODE) {
      setPaymentState((prev) => ({
        ...prev,
        paymentMode: value as PaymentModeType,
      }));
    }
  }, []);

  const handleFileSelect = (type: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = type === 'camera' ? 'image/*' : 'image/*';
    if (type === 'camera') {
      input.capture = 'environment';
    }

    return new Promise((resolve: any) => {
      input.onchange = (e: any) => {
        const files = e?.target?.files;
        if (files && files.length > 0) {
          processFiles(Array.from(files));
        }
        resolve();
      };
      input.click();
    });
  };

  const processFiles = (files: FileUploadOutput[]) => {
    if (files?.[0]) {
      const file = files[0];

      const newMedia: FileUploadOutput = {
        uri: URL.createObjectURL(file as unknown as Blob),
        name: file.name,
        file: file as unknown as File,
        lastModified: file.lastModified,
        size: file.size,
        data: file.data,
      };
      setUploadedMedia((prev) => [...prev, newMedia]);
    }

    setShowUploadActionModal(false);
  };

  const onMediaPress = (media: FileUploadOutput) => {
    setSelectedMedia(media);
    setParseImage(true);
  };

  const onParsePress = (media: FileUploadOutput) => {
    setSelectedMedia(media);
    setParseImage(true);
    setShowMediaActionModal(false);
  };

  const mediaAction = [
    {
      icon: SVGS.ViewImage,
      text: 'View Image',
      textClass: 'text-black',
      onPress: () => {
        setModalActionState({ showActionOption: false, showImage: true });
      },
    },
    {
      icon: SVGS.ParseIcon,
      text: 'Parse',
      textClass: 'text-black',
      onPress: () => onParsePress?.(selectedMedia as FileUploadOutput),
    },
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
    setShowMediaActionModal(false);
  };

  return {
    handleFieldChange,
    handleFileSelect,
    onMediaPress,
    uploadMediaAction,
    mediaAction,
  };
};
