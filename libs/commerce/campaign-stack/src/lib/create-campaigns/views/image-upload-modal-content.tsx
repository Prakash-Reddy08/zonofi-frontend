import {
  colors,
  getDocumentAsync,
  globalStyles,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import React, { useContext, useRef, useState } from 'react';
import './image-upload-modal-content.scss';

interface fileData {
  uri: string;
  type: string;
  data: any;
}

interface ImageUploadModalContentProps {
  setFileUploaded: React.Dispatch<React.SetStateAction<boolean>>;
  fileUploaded: boolean;
  setFileData: React.Dispatch<React.SetStateAction<fileData>>;
  fileData: fileData;
  cancelUpload: () => void;
  setOpenUploadModal: (value: React.SetStateAction<boolean>) => void;
  setUploadedFileDetails: React.Dispatch<
    React.SetStateAction<File | undefined>
  >;
  base64Uri: string
}

export const ImageUploadModalContent: React.FC<
  ImageUploadModalContentProps
> = ({
  setFileUploaded,
  fileUploaded,
  setFileData,
  fileData,
  cancelUpload,
  setOpenUploadModal,
  setUploadedFileDetails,
  base64Uri
}) => {
  const { theme } = useContext(ThemeContext);
  const cropperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [translateY, setTranslateY] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [scale, setScale] = useState(1);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const translateYRef = useRef(0);
  const translateXRef = useRef(0);
  const cropperWidth = 369;
  const cropperHeight = (9 / 16) * cropperWidth;


  React.useEffect(() => {
    if (imgRef.current && cropperRef.current && fileUploaded) {
      const img = imgRef.current;
      const cropper = cropperRef.current;

      if (img && cropper) {
        const cropperRect = cropper?.getBoundingClientRect();
        const imgRect = img?.getBoundingClientRect();

        const scaleX = img?.naturalWidth / imgRect.width;
        const scaleY = img?.naturalHeight / imgRect.height;

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = cropperRect.width * scaleX;
        canvas.height = cropperRect.height * scaleY;

        const x = (cropperRect.left - imgRect.left) * scaleX;
        const y = (cropperRect.top - imgRect.top) * scaleY;

        ctx &&
          ctx.drawImage(
            img,
            x,
            y,
            canvas.width,
            canvas.height,
            0,
            0,
            canvas.width,
            canvas.height
          );

        const base64Image = canvas.toDataURL('image/png');
        setFileData({
          ...fileData,
          uri: base64Image,
        });
      }
    }
  }, [fileUploaded]);

  const handleMouseDown = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>
  ) => {
    dragging.current = true;
    startX.current = e.clientX;
    startY.current = e.clientY;
  };

  const handleMouseMove = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>
  ) => {
    if (dragging.current) {
      const diffX = e.clientX - startX.current;
      const diffY = e.clientY - startY.current;
      setTranslateX(translateXRef.current + diffX);
      setTranslateY(translateYRef.current + diffY);
    }
  };

  const handleMouseUp = () => {
    dragging.current = false;
    translateXRef.current = translateX;
    translateYRef.current = translateY;
  };

  const handleWheel = (e: React.WheelEvent<HTMLImageElement>) => {
    e.preventDefault();
    const newScale = Math.min(Math.max(scale + e.deltaY * -0.01, 0.5), 3);
    setScale(newScale);
  };

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result: any) => {
        const file = result?.output[0].file;
        setFileData({
          uri: result?.output[0].uri as string,
          type: result?.output[0].file.type,
          data: result?.output[0].data,
        });

        setUploadedFileDetails(file);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  return (
    <div>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexColumn,
          width: '100%',
        }}
      >
          <div
            style={{
              ...theme.fontConfig.semiBold,
              color: 'rgb(71, 85, 105)',
              ...globalStyles.font18,
              alignSelf: 'center',
              zIndex: 10,
              cursor: 'default',
            }}
          >
            Drag the image to adjust
          </div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            alignSelf: 'flex-end',
            marginTop: -20,
            cursor: 'pointer',
          }}
          onClick={() => openFileSelector()}
        >
          <img src={SHARED_SVGS.ReturnIcon} alt="" />

          <GetString
            text="Retake"
            fontStyle="regular"
            fontColor={colors.vividSkyBlue.color}
            fontSize="16px"
            style={{
              ...globalStyles.mL2,
            }}
          />
        </div>
      </div>

      <div
        ref={imageRef}
        style={{
          position: 'relative',
          marginTop: 30,
          overflow: 'hidden',
          height: '40vh',
          borderRadius: 12,
        }}
      >
        <TransformWrapper
          initialScale={1}
          minScale={0.5}
          maxScale={3}
          limitToBounds={false}
          doubleClick={{ disabled: true }}
        >
          {({ zoomIn, zoomOut }) => (
            <>
              <TransformComponent>
                <img
                  src={base64Uri}
                  alt="Draggable Zoomable"
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onMouseDown={handleMouseDown}
                  onWheel={handleWheel}
                  ref={imgRef}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    cursor: 'grab',
                    transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
                  }}
                  draggable={true}
                />
              </TransformComponent>
              <div
                data-testid="cropper"
                className="cropper"
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onMouseDown={handleMouseDown}
                onWheel={handleWheel}
                ref={cropperRef}
                style={{ height: cropperHeight, width: cropperWidth }}
              />
              <div className="campaign-zoom-container">
                <div className="campaign-zoom-button" onClick={() => zoomOut()}>
                  <img src={SHARED_SVGS.MinusIcon} alt="" />
                </div>

                <div className="campaign-zoom-button" onClick={() => zoomIn()}>
                  <img src={SHARED_SVGS.IconPlus} alt="" />
                </div>
              </div>
            </>
          )}
        </TransformWrapper>
      </div>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcCenter,
          ...globalStyles.mT20,
        }}
      >
        <div
          style={{
            width: '48%',
            border: `1px dashed ${colors.steelBlue.color}`,
            ...globalStyles.pT12,
            ...globalStyles.pB12,
            ...globalStyles.borderRd6,
            ...globalStyles.mR10,
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowJcCenter,
            cursor: 'pointer',
          }}
          onClick={() => {
            cancelUpload();
            setOpenUploadModal(false);
          }}
        >
          <GetString
            text="Cancel"
            fontStyle="bold"
            fontSize="16px"
            fontColor={colors.steelBlue.color}
          />
        </div>
        <div
          style={{
            width: '48%',
            ...globalStyles.pT12,
            ...globalStyles.pB12,
            ...globalStyles.borderRd6,
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowJcCenter,
            cursor: 'pointer',
            background: `linear-gradient(90deg, ${Object.values(
              theme.gradientButton
            )})`,
          }}
          onClick={() => {
            setFileUploaded(true);
            setOpenUploadModal(false);
          }}
        >
          <GetString
            text="Save"
            fontStyle="bold"
            fontSize="16px"
            fontColor="#fff"
          />
        </div>
      </div>
    </div>
  );
};
