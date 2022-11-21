import DocumentPicker from 'react-native-document-picker';

export const filePickerNative = () => {
  return {
    getDocumentAsync,
  };
};

const getDocumentAsync = async () => {
  try {
    const res = await DocumentPicker.pick({
      type: [DocumentPicker.types.pdf],
    });

    return {
      path: res.uri,
      mime: res.type,
      contentUrl: res.name,
      size: res.size,
    };
  } catch (err) {
    if (DocumentPicker.isCancel(err)) {
      // User cancelled the picker, exit any dialogs or menus and move on
    } else {
      throw err;
    }
  }
};
