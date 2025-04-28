import {
  colors,
  CustomSvg,
  getDocumentAsync,
  globalStyles,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';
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
  base64Uri: string;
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
  base64Uri,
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

  const ropperSizeObj = [
    {
      width: 420,
      height: 236,
      type: 'Landscape',
      left: '3.6%',
      right: '88.5%',
    },
    {
      width: 300,
      height: 300,
      type: 'Square',
      left: '9%',
      right: '83.4%',
    },
    {
      width: 250,
      height: 312.5,
      type: 'Portrait',
      left: '10.6%',
      right: '80.6%',
    },
  ];

  const [cropperSize, setCropperSize] = useState(ropperSizeObj[0]);

  const resetImagePosition = (translateX: number, translateY: number) => {
    setTranslateX(translateX);
    setTranslateY(translateY);
    translateXRef.current = translateX;
    translateYRef.current = translateY;
  };

  const handleResolutionChange = () => {
    resetImagePosition(226, 108);
  };

  console.log(scale, translateX, translateY, 'scale');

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

  React.useEffect(() => {
    resetImagePosition(226, 108);
  }, []);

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
        <GetString
          style={{
            zIndex: 10,
            cursor: 'default',
          }}
          isTextCentered={true}
          fontStyle="semibold"
          fontSize="18px"
          text={'Drag the image to adjust'}
        />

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
            style={{ ...globalStyles.mL2 }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'row', marginTop: 20 }}>
        {/* Image Cropper */}
        <div
          ref={imageRef}
          style={{
            position: 'relative',
            overflow: 'hidden',
            height: 360,
            flex: 1,
            borderRadius: 12,
          }}
        >
          <TransformWrapper
            initialScale={0.56}
            minScale={0.5}
            maxScale={3}
            limitToBounds={false}
            doubleClick={{ disabled: true }}
          >
            {({ zoomIn, zoomOut }) => (
              <>
                <TransformComponent>
                  <img
                    src={fileData?.uri}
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
                  className="campaign-resolution-container"
                  style={{
                    marginRight: 12,
                    gap: 12,
                    left: cropperSize?.left,
                  }}
                >
                  <button
                    style={{
                      height: 30,
                      borderRadius: 6,
                      background: '#000',
                      color: '#fff',
                      border: 'none',
                      cursor: 'pointer',
                      width: 40,
                      ...(cropperSize.type === 'Square'
                        ? { border: '1px solid #bfc0c2' }
                        : {}),
                    }}
                    onClick={() => {
                      setCropperSize(ropperSizeObj[1]);
                      resetImagePosition(232, 52);
                    }}
                  >
                    1:1
                  </button>
                  <button
                    style={{
                      height: 30,
                      borderRadius: 6,
                      background: '#000',
                      color: '#fff',
                      border: 'none',
                      cursor: 'pointer',
                      paddingLeft: 6,
                      width: 40,
                      ...(cropperSize.type === 'Landscape'
                        ? { border: '1px solid #bfc0c2' }
                        : {}),
                    }}
                    onClick={() => {
                      setCropperSize(ropperSizeObj[0]);
                      resetImagePosition(232, 108);
                    }}
                  >
                    16:9
                  </button>
                  <button
                    style={{
                      height: 30,
                      borderRadius: 6,
                      background: '#000',
                      color: '#fff',
                      border: 'none',
                      cursor: 'pointer',
                      width: 40,

                      ...(cropperSize.type === 'Portrait'
                        ? { border: '1px solid #bfc0c2' }
                        : {}),
                    }}
                    onClick={() => {
                      setCropperSize(ropperSizeObj[2]);
                      resetImagePosition(232, 42);
                    }}
                  >
                    4:5
                  </button>
                </div>
                <div
                  data-testid="cropper"
                  className="cropper"
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onMouseDown={handleMouseDown}
                  onWheel={handleWheel}
                  ref={cropperRef}
                  style={{
                    width: cropperSize.width,
                    height: cropperSize.height,
                  }}
                />
                <div
                  className="campaign-zoom-container"
                  style={{ left: cropperSize?.right }}
                >
                  <div
                    className="campaign-zoom-button"
                    onClick={() => zoomOut()}
                  >
                    <img src={SHARED_SVGS.MinusIcon} alt="" />
                  </div>
                  <div
                    className="campaign-zoom-button"
                    onClick={() => zoomIn()}
                  >
                    <img src={SHARED_SVGS.IconPlus} alt="" />
                  </div>
                </div>
              </>
            )}
          </TransformWrapper>
        </div>
      </div>

      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcCenter,
          ...globalStyles.mT20,
        }}
      >
        <DualButton
          primary={{
            text: 'Cancel',
            onClick: () => {
              cancelUpload();
              setOpenUploadModal(false);
            },
            disabled: false,
            fontColor: '#DD360C',
            backgroundColor: 'transparent',
            borderRadius: '4px',
            font: 'semibold',
            border: 'solid 1px #DD360C',
            width: '120px',
            icon: (
              <div style={{ ...globalStyles.mR4, height: 20 }}>
                <CustomSvg
                  svg={SHARED_SVGS.CrossIconComponent}
                  colors={{
                    fill: '#DD360C',
                  }}
                  height={16}
                  width={16}
                />
              </div>
            ),
          }}
          secondary={{
            text: 'Save',
            onClick: () => {
              setFileUploaded(true);
              setOpenUploadModal(false);
            },
            icon: (
              <img src={SHARED_SVGS.TickDoneCheck} style={globalStyles.mR4} />
            ),
            disabled: false,
            backgroundColor: '#32A7E8',
            borderRadius: '4px',
            font: 'semibold',
            width: '120px',
          }}
        />
      </div>
    </div>
  );
};
