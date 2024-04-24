import React from 'react';
import { Image, Transformer } from 'react-konva';
import Konva from 'konva';
import useImage from 'use-image';
import { v4 as uuidv4 } from 'uuid';


const SingleImage = ({ imageProps, isSelected, onSelect, onChange, }) => {

  const [image] = useImage(imageProps.image);

  // const copy_obj={...imageProps}
  // delete copy_obj.image
  const imageRef = React.useRef() as any;
  const trRef = React.useRef() as any;

  React.useEffect(() => {
    if (isSelected) {
      trRef.current.nodes([imageRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  const circle = new Konva.Circle({
    x: 150,
    y: 150,
    radius: 70,
    fill: 'red',
    draggable: true,
  });

  return (
    <>
      <Image
         onClick={onSelect}
         onTap={onSelect}
         ref={imageRef} 
         image={image}
         x={imageProps.x}
         y={imageProps.y}
         width={imageProps.width}
         height={imageProps.height}
         src={imageProps?.image}
         zIndex={2000} 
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

export default SingleImage;
