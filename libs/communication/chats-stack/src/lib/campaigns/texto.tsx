import React from 'react';
import { TextEditor } from './textEditor';
import { Text, Group, Transformer } from 'react-konva';
import { StylesObj } from './campaigns';
import { Html } from 'react-konva-utils';
interface TextoProps {
  index: number;
  onSelect: (index: number) => void;
  shapeProps: StylesObj;
  isSelected: boolean;
  onChange: (newAttrs: any) => void;
  onChangeEvent: (newAttrs: any) => void;
  handleTextDblClick: (e: any, index: number) => void;
}

export const Texto: React.FC<TextoProps> = ({
  shapeProps,
  isSelected,
  onSelect,
  onChange,
  index,
  onChangeEvent,
  handleTextDblClick,
}) => {
  const shapeRef = React.useRef() as any;
  const trRef = React.useRef() as any;

  React.useEffect(() => {
    if (isSelected) {
      // we need to attach transformer manually
      trRef.current.setNode(shapeRef.current);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  // React.useEffect(() => {
  // if (isSelected) {
  //   onSelect(index);
  //   handleTextDblClick({}, index);
  // }
  // },[isSelected, shapeProps.textValue])

  return (
    <>
      <Group>
        <Text
          {...shapeProps}
          ref={shapeRef}
          zIndex={50000}
          fontSize={shapeProps.fontSize}
          // align={shapeProps.align}
          fontStyle={shapeProps.fontStyle}
          fontFamily={shapeProps.fontFamily}
          draggable
          text={shapeProps.textValue}
          x={shapeProps.x}
          y={shapeProps.y}
          wrap="word"
          width={shapeProps.width}
          onClick={(e) => {
            onSelect(index);
            handleTextDblClick(e, index);
          }}
          visible={!shapeProps.textEditVisible}
          onDragStart={() => {
            // onChange({
            //   ...shapeProps,
            //   textEditVisible: false,
            // });
          }}
          onDragEnd={(e) => {
            onChange({
              ...shapeProps,
              x: e.target.x(),
              y: e.target.y(),
            });
          }}
          onTransformEnd={(e) => {
            // transformer is changing scale

            const node = shapeRef.current;
            const scaleX = node.scaleX();
            const scaleY = node.scaleY();
            // we will reset it back
            node.scaleX(1);
            node.scaleY(1);
            onChange({
              ...shapeProps,
              rotation: node.rotation(),
              x: node.x(),
              y: node.y(),
              width: node.width() * scaleX,
              height: node.height() * scaleY,
            });
          }}
        />
        {shapeProps.textEditVisible && (
          <TextEditor
            value={shapeProps.textValue}
            textNodeRef={shapeRef}
            onChange={(newValue) => {
              onChangeEvent({
                ...shapeProps,
                textValue: newValue[0],
                height: newValue[1],
              });
            }}
            onBlur={() => {
              onChange({
                ...shapeProps,
                textEditVisible: false,
              });
            }}
          />
        )}
      </Group>
      {isSelected && (
        <Transformer
          ref={trRef}
          flipEnabled={false}
          anchorStroke={'#909194'}
          anchorStrokeWidth={1}
          anchorCornerRadius={10}
          anchorFill={'#fff'}
          anchorSize={12}
          borderStroke={'#cc66c9'}
          borderStrokeWidth={1.9}
          rotateEnabled={false}
        />
      )}
    </>
  );
};
