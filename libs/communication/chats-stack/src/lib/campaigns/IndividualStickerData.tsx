import React from 'react';
import { Group, Image, Text, Transformer } from 'react-konva';
import useImage from 'use-image';
import { v4 as uuidv4 } from 'uuid';

export const IndividualStickerData = ({
  imageProps,
  isSelected,
  onSelect,
  onChange,
  // stickerUrl
}) => {
  const imageRef = React.useRef() as any;
  const trRef = React.useRef() as any;
  const [stickerImage] = useImage(imageProps?.src || imageProps.image);

  React.useEffect(() => {
    if (isSelected) {
      trRef.current.nodes([imageRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Image
        onClick={onSelect}
        onTap={onSelect}
        ref={imageRef}
        image={stickerImage}
        x={imageProps.x}
        y={imageProps.y}
        width={imageProps.width}
        height={imageProps.height}
        src={imageProps.src}
        sticker={true}
        zIndex={1800000}
        id={uuidv4()}
        draggable
        onDragEnd={(e) => {
          onChange({
            ...imageProps,
            // image:image,
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={(e) => {
          const node = imageRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          node.scaleX(1);
          node.scaleY(1);
          onChange({
            ...imageProps,
            // image:image,
            x: node.x(),
            y: node.y(),
            width: Math.max(5, node.width() * scaleX),
            height: Math.max(node.height() * scaleY),
          });
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          flipEnabled={false}
          anchorStroke= {'#909194'}
          anchorStrokeWidth={1}
          anchorCornerRadius={10} 
          anchorFill= {'#fff'}
          anchorSize={12}
          borderStroke={'#cc66c9'}
          borderStrokeWidth={1.9}
          rotateEnabled={false}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox;
            }
            return newBox;
          }}
        />
        
      )}
    </>
  );
};
