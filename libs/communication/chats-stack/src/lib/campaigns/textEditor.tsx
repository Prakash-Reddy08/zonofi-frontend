import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Html } from 'react-konva-utils';

export const TextEditor = ({
  textNodeRef,
  value,
  onChange,

}) => {
  const [style, setStyle] = useState({});
  const [textEdit, setTextEdit] = useState(value);
  const [textareaHeight, setTextareaHeight] = useState(0);

  useEffect(() => {
    const textNode = textNodeRef.current;
    const newStyle: any = {
      width: textNode.width() - textNode.padding() * 2,
      height: textNode.height() - textNode.padding() * 2 + 10,
      fontSize: textNode.fontSize(),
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
      bottom: textNode.getLayer().height() - (textNode.y() + textNode.height()),
    };
    newStyle.marginTop = margins.top;
    newStyle.marginLeft = margins.left;
    newStyle.marginRight = margins.right;
    newStyle.marginBottom = margins.bottom;
    newStyle.textDecoration = textNode.textDecoration();
    newStyle.fontWeight = textNode.fontStyle();

    setStyle(newStyle);
  }, []);

  const handleTextareaChange = (text) => {
    setTextEdit(text);
    const arrayRes = [textEdit, textareaHeight];
    onChange(arrayRes);
  };

  return (
    <Html>
      <TextInput
        style={[styles.textArea, style]}
        value={textEdit}
        onChangeText={handleTextareaChange}
        multiline={true}
      /> 
   </Html>
  );
};

const styles = StyleSheet.create({
  textArea: {
    // width: '100%',
    // height: '100%',
    flex: 1,
    borderColor: 'transparent',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingTop: 2,
    paddingBottom: 2,
    textAlignVertical: 'top',
    fontSize: 16,
    lineHeight: 20,
  },
});

export default TextEditor;
