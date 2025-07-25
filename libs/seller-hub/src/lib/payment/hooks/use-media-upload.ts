import { MediaItem } from '@zonofi/zono-money-store';
import { useRef, useState } from 'react';
import { SVGS } from '../../assets';

export const useMediaUpload = (
  setUploadedMedia: React.Dispatch<React.SetStateAction<MediaItem[]>>
) => {
  const galleryRef = useRef<HTMLInputElement | null>(null);
  const cameraRef = useRef<HTMLInputElement | null>(null);

  const [showMediaActionModal, setShowMediaActionModal] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem>();
  const [modalActionState, setModalActionState] = useState({
    showActionOption: false,
    showImage: false,
  });
  const [showUploadActionModal, setShowUploadActionModal] = useState(false);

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

  const onMediaPress = (media: MediaItem) => {};

  const onSavePrices = () => {};

  const onParsePress = (media: MediaItem) => {};

  const onDeletePress = (media: MediaItem) => {};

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

  return {
    galleryRef,
    cameraRef,
    showMediaActionModal,
    setShowMediaActionModal,
    selectedMedia,
    setSelectedMedia,
    modalActionState,
    setModalActionState,
    showUploadActionModal,
    setShowUploadActionModal,
    handleFileSelect,
    mediaAction,
    uploadMediaAction,
    onMediaPress,
    onSavePrices,
  };
};
