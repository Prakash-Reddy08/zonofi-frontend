import { Dispatch, SetStateAction, useCallback, useRef } from 'react';
import { PaymentFieldKeys, PaymentModeType } from '../../../constants';
import {
  getSellerWorkspaceId,
  MediaItem,
  PaymentDetailsMap,
  useAppSelector,
  useLazyDeleteDocumentQuery,
} from '@zonofi/zono-money-store';
import { defaultPaymentDetails, paymentTypeFields } from '../../constant';
import { SVGS } from '../../../assets';

export interface UsePaymentEditHandlersProps {
  setPaymentState: Dispatch<
    SetStateAction<{
      paymentMode: PaymentModeType | null;
      paymentType: string;
    }>
  >;
  setPaymentDetails: Dispatch<SetStateAction<PaymentDetailsMap>>;
  setUploadedMedia: Dispatch<SetStateAction<MediaItem[]>>;
  setShowUploadActionModal: Dispatch<SetStateAction<boolean>>;
  setSelectedMedia: Dispatch<SetStateAction<MediaItem | undefined>>;
  setParseImage: Dispatch<SetStateAction<boolean>>;
  setShowMediaActionModal: Dispatch<SetStateAction<boolean>>;
  setModalActionState: Dispatch<
    SetStateAction<{
      showActionOption: boolean;
      showImage: boolean;
    }>
  >;
  selectedMedia?: MediaItem;
  uploadedMedia: MediaItem[];
  paymentId: string | undefined;
  parseId?: number;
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
  const galleryRef = useRef<HTMLInputElement | null>(null);
  const cameraRef = useRef<HTMLInputElement | null>(null);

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

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newMedia: MediaItem[] = Array.from(files).map((file, index) => ({
        id: Date.now() + index,
        name: file.name,
        path: URL.createObjectURL(file),
        mime: file.type,
      }));

      setUploadedMedia((prev) => [...prev, ...newMedia]);
    }

    setShowUploadActionModal(false);
    event.target.value = '';
  };

  const onMediaPress = (media: MediaItem) => {
    setSelectedMedia(media);
    setParseImage(true);
  };

  const onParsePress = (media: MediaItem) => {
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
      onPress: () => onParsePress?.(selectedMedia as MediaItem),
    },
    {
      icon: SVGS.DeleteIcon,
      text: 'Delete',
      textClass: 'text-red',
      onPress: () => onDeletePress?.(selectedMedia as MediaItem),
    },
  ];

  const uploadMediaAction = [
    {
      icon: SVGS.ImageFrame,
      text: 'Choose from Photos',
      textClass: 'text-black',
      onPress: () => {
        galleryRef.current?.click();
      },
    },
    {
      icon: SVGS.CameraIcon,
      text: 'Take Photo',
      textClass: 'text-black',
      onPress: () => {
        cameraRef.current?.click();
      },
    },
  ];

  const onDeletePress = async (media: MediaItem) => {
    const updatedMediaList = uploadedMedia.filter(
      (item) => item.id !== media.id
    );
    setUploadedMedia(updatedMediaList);
    if (media.path.startsWith('https://')) {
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

    if (media.id === parseId) {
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
    setShowUploadActionModal(false);
  };

  return {
    handleFieldChange,
    handleFileSelect,
    onMediaPress,
    uploadMediaAction,
    mediaAction,
    galleryRef,
    cameraRef,
  };
};
