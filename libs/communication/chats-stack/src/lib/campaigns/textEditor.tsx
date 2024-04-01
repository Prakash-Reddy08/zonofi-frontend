import React, { useState, useEffect, useLayoutEffect } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Html } from 'react-konva-utils';

export const TextEditor = ({
  textNodeRef,
  value,
  onChange,
  onBlur,
  canvasAreaLayout
}) => {
  const [style, setStyle] = useState({});
  const [textEdit, setTextEdit] = useState(value);
  const [textareaHeight, setTextareaHeight] = useState(0);

  useLayoutEffect(() => {
    const textNode = textNodeRef.current;
    console.log('textNode33', textNode)
    const newStyle: any = {
      width: textNode.width() - textNode.padding() * 2 + 'px',
      height: textNode.height() - textNode.padding() * 2 + 10 + 'px',
      fontSize: textNode.fontSize() + 'px',
      border: 'none',
      padding: 0,
      overflow: 'hidden',
      background: 'none',
      outline: 'none',
      resize: 'none',
      lineHeight: textNode.lineHeight() + 0.01,
      fontFamily: '"' + textNode.fontFamily() + '"',
      transformOrigin: 'left top',
      textAlign: textNode.align(),
      color: textNode.fill(),
      overflowWrap: 'break-word',
      whiteSpace: 'normal',
      userSelect: 'text',
      wordBreak: 'normal',
    };
    const margins = {
        top: textNode.y(),
        left: textNode.x(),
        right: textNode.getLayer().width() - (textNode.x() + textNode.width()),
        bottom: textNode.getLayer().height() - (textNode.y() + textNode.height())
      };
      newStyle.marginTop = margins.top + 'px';
      newStyle.marginLeft = margins.left + 'px';
      newStyle.marginRight = margins.right + 'px';
      newStyle.marginBottom = margins.bottom + 'px';
      newStyle.textDecoration= textNode.textDecoration()
      newStyle.fontWeight = textNode.fontStyle()
      

    if (JSON.stringify(newStyle) !== JSON.stringify(style)) {
      setStyle(newStyle);
    }
  },[]);

  const handleTextareaChange = (event) => {
    const arrayRes=[]

    setTextEdit(event.target.value);
    if (textareaHeight !== event.target.scrollHeight){
      setTextareaHeight(event.target.scrollHeight);
    }

    arrayRes.push(textEdit)
    arrayRes.push(textareaHeight)
    onChange(arrayRes)
  };

  return (
    <Html>
       {/* <div
        style={{
          ...style,
        }}
      >
        {canvasAreaLayout('text')}
      </div> */}
      <textarea
        style={{
          ...style,
        }}
        value={textEdit}
        onChange={(event) => {
          handleTextareaChange(event)
        }}
        onBlur={onBlur}
      />
    </Html>
  );
};

const styles = StyleSheet.create({
  textArea: {
    // width: '100%',
    // height: '100%',
    // flex: 1,
    borderColor: 'transparent',
    borderWidth: 1,
    borderRadius: 4,
    // paddingHorizontal: 4,
    paddingTop: 2,
    paddingBottom: 2,
    // textAlignVertical: 'top',
    fontSize: 16,
    lineHeight: 20,
  },
});

export default TextEditor;
