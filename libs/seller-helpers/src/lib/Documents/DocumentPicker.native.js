import DocumentPicker from 'react-native-document-picker';

export default {
  get name() {
    return 'DocumentPicker';
  },

  async getDocumentAsync() {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf],
      });
      console.log(
        'getDocumentAsync',
        res.uri,
        res.type, // mime type
        res.name,
        res.size,
      );

      return {
        path: res.uri,
        // path: file.uri,
        mime: res.type,
        contentUrl: res.name,
        size: res.size,
      };
      // FileViewer.open(res.uri)
      //   .then(() => {
      //     // success
      //     console.log('success');
      //   })
      //   .catch((_err) => {
      //     // error
      //     console.log('error');
      //   });
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        // User cancelled the picker, exit any dialogs or menus and move on
      } else {
        throw err;
      }
    }
    // FileViewer.open(path, {showOpenWithDialog: true})
    //   .then(() => {
    //     // success
    //   })
    //   .catch((error) => {
    //     // error
    //   });
  },
};
