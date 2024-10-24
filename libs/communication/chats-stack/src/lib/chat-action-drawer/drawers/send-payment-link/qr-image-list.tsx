import { COMMS_SVGS } from '../../../assets';

import {
  SignedUrlResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyDeleteDocumentQuery,
  useQrCodeWorkspaceDocumentsMutation,
  useGetLoggedInUserType,
  getUserData,
  store,
} from '@zonofi/seller-rtk-store';

import {
  LoadingSpinner,
  ThemeContext,
  colors,
  getDocumentAsync,
  WarningModal,
} from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import Icon from 'react-native-easy-icon';
import { QrCodeCard } from './qr-code-card';
import jsQR from 'jsqr';
import { RemoveFromS3, UploadToS3, FileUploadOutput } from '@zonofi/common';

type ImageSelection = SignedUrlResponse & { id: string };

interface QrImageListProps {
  selected: ImageSelection;
  setSelected: (vl: ImageSelection) => void;
  qrCodes: ImageSelection[];
  fetchUploadedFiles: () => void;
}

export const QrImageList: React.FC<QrImageListProps> = ({
  selected,
  setSelected,
  qrCodes,
  fetchUploadedFiles,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const loggerType = useGetLoggedInUserType();
  const [initialCard, setInitialCard] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);
  const [file, setFile] = useState<FileUploadOutput>();
  const [warningModal, setWarningModal] = useState(false);
  const [deleteFileName, setDeleteFileName] = useState('');
  const [isInvalidQR, setIsInvalidQR] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [defaultWarningModel, setDefaultWarningModel] = useState(false);
  const [itemDetails, setItemDetails] = useState<any>({});

  const cardWidth = 165;

  const [upload, uploadResponse] = useQrCodeWorkspaceDocumentsMutation();
  const [updateUpload, updateResponse] = useQrCodeWorkspaceDocumentsMutation();
  const [deleteFile, deleteResponse] = useLazyDeleteDocumentQuery();
  const user = getUserData(store.getState());
  console.log(user, 'return the user');
  const cfaId = user?.cfaIDs?.[0];

  const userName = user?.firstName;
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    const defaultQrCode = qrCodes.find((qrCode) => qrCode.defaultQr === 'true');

    if (defaultQrCode) {
      setSelected(defaultQrCode);
    } else if (qrCodes.length > 0) {
      setSelected(qrCodes[0]);
    }
  }, [qrCodes]);

  const checkContainerWidth = () => {
    const container = document.querySelector('.qr-image-list') as HTMLElement;
    if (container) {
      const containerWidth = container.clientWidth;
      const calculatedCardsToShow = Math.floor(containerWidth / cardWidth);
      setCardsToShow(calculatedCardsToShow);
    }
  };

  React.useEffect(() => {
    checkContainerWidth();
    window.addEventListener('resize', checkContainerWidth);

    return () => {
      window.removeEventListener('resize', checkContainerWidth);
    };
  }, []);

  const cardCount = useMemo(
    () => (qrCodes?.length || 0) + 1,
    [qrCodes?.length]
  );

  const validateQRCode = async (file: File) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (event) => {
        const image = new Image();
        image.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = image.width;
          canvas.height = image.height;
          ctx.drawImage(image, 0, 0, image.width, image.height);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height);
          if (code) {
            // QR code detected
            console.log('QR Code Data:', code.data);
            // Perform validation on code.data as needed
            resolve(true);
          } else {
            resolve(false);
          }
        };
        image.src = event.target.result?.toString();
      };
      reader.readAsDataURL(file);
    });
  };

  const handleUpload = async () => {
    const result = await getDocumentAsync({
      type: 'image/*',
      multiple: false,
    });
    if (result) {
      setIsUploading(true);
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = result?.output;
        setFile(files[0]);
        const file = files[0].file;
        console.log('file: ', file);
        const isQRValid = await validateQRCode(file);

        console.log('isQRValid: ', isQRValid);

        if (isQRValid) {
          setIsInvalidQR(false);
          upload({
            workspaceId,
            documentType: 'payment',
            entityId: file.name.substring(0, file.name.lastIndexOf('.')),
            mimeType: file.type,
            subType: 'qr_code',
            userName: userName,
            ...(loggerType === 'cfa' ? { teamMemberId: user?.inviteId } : {}),
          });
        } else {
          setIsInvalidQR(true);
          setIsUploading(false);
        }
      }
    }
  };
  function getMimeType(extension) {
    switch (extension) {
      case 'png':
        return 'image/png';
      case 'jpg':
      case 'jpeg':
        return 'image/jpeg';
      case 'gif':
        return 'image/gif';
      case 'bmp':
        return 'image/bmp';
      case 'svg':
        return 'image/svg+xml';
      default:
        return 'application/octet-stream';
    }
  }

  const handleDelete = async () => {
    setWarningModal(false);
    await deleteFile({
      workspaceId,
      documentType: 'payment/qr_code',
      entityId: deleteFileName.substring(0, deleteFileName.lastIndexOf('.')),
    });
    fetchUploadedFiles();
  };

  console.log(deleteFileName, 'return the deleteFileDetails');

  const handleDefault = async () => {
    setDefaultWarningModel(false);
    const typeRes = getMimeType(itemDetails?.type);
    const uploadData = {
      workspaceId,
      documentType: 'payment',
      entityId: deleteFileName.substring(0, deleteFileName.lastIndexOf('.')),
      mimeType: typeRes,
      subType: 'qr_code',
      defaultQr: 'true',
      userName: userName,
      ...(loggerType === 'cfa' ? { teamMemberId: user?.inviteId } : {}),
    };

    await updateUpload(uploadData);
    setSelected(itemDetails);
    fetchUploadedFiles();
  };

  const onUploadFile = async (presignedUrl: string) => {
    const uploadFile = { type: file?.file.type, uri: file?.uri as string };
    await UploadToS3(presignedUrl, uploadFile);
    fetchUploadedFiles();
    setIsUploading(false);
  };

  useEffect(() => {
    if (uploadResponse.isSuccess && uploadResponse.data) {
      const { presignedUrl } = uploadResponse.data;

      onUploadFile(presignedUrl);
    }
  }, [uploadResponse]);

  const onDeleteFile = async (presignedUrl: string) => {
    await RemoveFromS3(presignedUrl);
    fetchUploadedFiles();
    setWarningModal(false);
  };

  // useEffect(() => {
  //   if (
  //     deleteResponse?.isSuccess &&
  //     deleteResponse?.data &&
  //     deleteResponse?.data?.length > 1
  //   ) {
  //     const { url } = (deleteResponse?.data || [])?.[0];
  //     if (url) onDeleteFile(url);
  //   }
  // }, [deleteResponse]);

  const uploadCard = () => {
    return (
      <div
        className="qr-card upload"
        style={{
          border: `2px dashed ${theme.secondary}`,
          background: `${theme.secondary}1A`,
          maxWidth: 165,
          minHeight: 250,
        }}
        onClick={handleUpload}
      >
        {isUploading ? (
          <LoadingSpinner size={'small'} />
        ) : (
          <>
            <COMMS_SVGS.UploadArrow color={theme.secondary} />
            <span
              style={{
                ...theme.fontConfig.semiBold,
                color: theme.secondary,
                fontSize: 14,
                textAlign: 'center',
              }}
            >
              Upload QR Image
            </span>
          </>
        )}
      </div>
    );
  };

  const renderCards = () => {
    const cards = qrCodes
      .sort((a, b) => {
        if (a.defaultQr === 'true' && b.defaultQr !== 'true') return -1;
        if (a.defaultQr !== 'true' && b.defaultQr === 'true') return 1;
        return 0;
      })
      .map((item, index) => {
        const { file, filename, id, type, defaultQr, userName } = item;
        return (
          <QrCodeCard
            key={index}
            fileName={filename}
            url={file}
            defaultQr={defaultQr}
            userName={userName}
            selected={id === selected?.id}
            onSelect={() => setSelected(item)}
            onDelete={() => {
              setWarningModal(true);
              setDeleteFileName(filename);
            }}
            onDefault={() => {
              setDeleteFileName(filename);
              setDefaultWarningModel(true);
              setItemDetails(item);
            }}
          />
        );
      });
    return [...cards, uploadCard()];
  };

  const onLeft = () => {
    let nextInitialCard = initialCard - 1;
    if (nextInitialCard < 0) {
      nextInitialCard = cardCount - cardsToShow;
    }
    setInitialCard(nextInitialCard);
  };

  const onRight = () => {
    let nextInitialCard = initialCard + 1;
    if (cardCount - cardsToShow < nextInitialCard) {
      nextInitialCard = 0;
    }
    setInitialCard(nextInitialCard);
  };

  const translateX = -initialCard * (cardWidth + 20);

  return (
    <div className="qr-list-container">
      <div className="heading">
        <div
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: theme.text.primary,
          }}
        >
          Your Payment QR
        </div>
        <div
          style={{
            ...theme.fontConfig.regular,
            fontSize: 12,
            color: colors.gray.primary,
          }}
        >
          Manage your UPI QR image. With this QR your will be able to collect
          payment for the buyer.
        </div>
        {isInvalidQR && (
          <span
            className="comms-font-size-small"
            style={{
              color: colors.persianRed.color,
              ...theme.fontConfig.regular,
            }}
          >
            Invalid image uploaded. Please upload a QR code
          </span>
        )}
      </div>
      <div className="qr-image-list">
        {initialCard !== 0 && (
          <div className="arrow left">
            <Icon
              type="antdesign"
              name="leftcircleo"
              size={24}
              color={theme.secondary}
              onPress={onLeft}
            />
          </div>
        )}
        <div className="card-container">
          <div
            className="qr-card-wrapper"
            style={{
              transform: `translateX(${translateX}px)`,
            }}
          >
            {renderCards()}
          </div>
        </div>
        {initialCard + cardsToShow < cardCount && (
          <div className="arrow right">
            <Icon
              type="antdesign"
              name="rightcircleo"
              size={24}
              color={theme.secondary}
              onPress={onRight}
            />
          </div>
        )}
        <WarningModal
          open={warningModal}
          onClose={() => setWarningModal(false)}
          heading="Delete QR Code"
          content={
            'Are you sure, you want to delete this qr code? This action cannot be undone.'
          }
          cancelButton={{
            text: 'Cancel',
            onPress: () => setWarningModal(false),
          }}
          primaryButton={{
            text: 'Delete QR',
            onPress: handleDelete,
          }}
          primaryButtonColors={['#C93532', '#C93532']}
        />
        <WarningModal
          open={defaultWarningModel}
          onClose={() => setDefaultWarningModel(false)}
          heading="Default Settings"
          content={'Are you sure, you want to Default this qr code?.'}
          cancelButton={{
            text: 'Cancel',
            onPress: () => setDefaultWarningModel(false),
          }}
          primaryButton={{
            text: 'Set Default',
            onPress: handleDefault,
          }}
          primaryButtonColors={['#C93532', '#C93532']}
        />
      </div>
    </div>
  );
};
