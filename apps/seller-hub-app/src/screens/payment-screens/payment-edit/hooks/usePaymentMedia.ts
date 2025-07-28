import { useRef, useState } from 'react';
import { SVGS } from '@zonofi/seller-hub';

export function usePaymentMedia({
  sellerWorkspaceId,
  paymentId,
  uploadedMediaInit = [],
  onDeleteFile,
  onUploadDocument,
  onUploadToS3,
  onShowToast,
  defaultPaymentDetails,
  setPaymentDetails,
  setPaymentState,
  parseId,
  setParseId,
}: any) {
  const galleryRef = useRef<HTMLInputElement | null>(null);
  const cameraRef = useRef<HTMLInputElement | null>(null);

  const [uploadedMedia, setUploadedMedia] = useState<any[]>(uploadedMediaInit);
  const [showMediaActionModal, setShowMediaActionModal] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<any>();
  const [modalActionState, setModalActionState] = useState({
    showActionOption: false,
    showImage: false,
  });
  const [showUploadActionModal, setShowUploadActionModal] = useState(false);
  const [parseImage, setParseImage] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newMedia: any[] = Array.from(files).map((file, index) => ({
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

  const onMediaPress = (media: any) => {
    setSelectedMedia(media);
    setParseImage(true);
  };

  const onParsePress = (media: any) => {
    setSelectedMedia(media);
    setParseImage(true);
    setShowMediaActionModal(false);
  };

  const onDeletePress = async (media: any) => {
    const updatedMediaList = uploadedMedia.filter(
      (item) => item.id !== media.id
    );
    setUploadedMedia(updatedMediaList);
    if (media.path.startsWith('https://') && onDeleteFile) {
      await onDeleteFile(media);
    }
    setShowUploadActionModal(false);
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
      onPress: () => onParsePress(selectedMedia),
    },
    {
      icon: SVGS.DeleteIcon,
      text: 'Delete',
      textClass: 'text-red',
      onPress: () => onDeletePress(selectedMedia),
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

  return {
    galleryRef,
    cameraRef,
    uploadedMedia,
    setUploadedMedia,
    showMediaActionModal,
    setShowMediaActionModal,
    selectedMedia,
    setSelectedMedia,
    modalActionState,
    setModalActionState,
    showUploadActionModal,
    setShowUploadActionModal,
    parseImage,
    setParseImage,
    handleFileSelect,
    onMediaPress,
    onParsePress,
    onDeletePress,
    mediaAction,
    uploadMediaAction,
  };
}
