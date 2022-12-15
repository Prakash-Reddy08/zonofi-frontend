import DocumentPicker from 'react-native-document-picker';

export const filePickerNative = () => {
  return {
    getDocumentAsync,
  };
};

//TO-DO
//@ts-ignore
const getDocumentAsync = async () => {
  try {
    const response = await DocumentPicker.pick({
      type: [DocumentPicker.types.pdf],
    });

    return response.map((item) => {
      return {
        path: item.uri,
        mime: item.type,
        contentUrl: item.name,
        size: item.size,
      };
    });
  } catch (err) {
    if (DocumentPicker.isCancel(err)) {
      // User cancelled the picker, exit any dialogs or menus and move on
    } else {
      throw err;
    }
  }
};
