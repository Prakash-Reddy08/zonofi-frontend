// import RNFetchBlob from 'rn-fetch-blob';
// import { ToastAndroid } from 'react-native';
// import { checkFilePermissions } from '../../../Utils/FilePermissions';
// import { Platform } from 'react-native';
// import FileViewer from 'react-native-file-viewer';
// import RNFS from 'react-native-fs';
// import Share from 'react-native-share';
import React from 'react';
// export default {
//   get name() {
//     return 'DocumentDownloader';
//   },
//   async downloadFile(linkSource, fileName, mime) {
//     if (await checkFilePermissions(Platform.OS)) {
//       RNFetchBlob.config({
//         addAndroidDownloads: {
//           useDownloadManager: true,
//           title: fileName,
//           description: 'File is being downloaded',
//           mime,
//           mediaScannable: true,
//           notification: true,
//           path: `${RNFetchBlob.fs.dirs.DownloadDir}/${fileName}`,
//         },
//       })
//         .fetch('GET', linkSource)
//         .then((res) => {
//           console.log(
//             'res path',
//             res,
//             res.path(),
//             `${RNFetchBlob.fs.dirs.DownloadDir}/${fileName}`,
//           );
//           ToastAndroid.showWithGravityAndOffset(
//             'File Downloaded',
//             ToastAndroid.LONG,
//             ToastAndroid.BOTTOM,
//             0,
//             150,
//           );
//         });
//     }
//   },
//   async downloadAndOpenDocuments(url, fileName, mime) {
//     const localPath = `file://${RNFS.ExternalStorageDirectoryPath}/Download/zono/${fileName}`;
//     const options = {
//       fromUrl: url,
//       toFile: localPath,
//     };
//     console.log('options', options);
//     if (await checkFilePermissions('android')) {
//       return RNFS.downloadFile(options)
//         .promise.then(() => {
//           return FileViewer.open(localPath, { showOpenWithDialog: true })
//             .then((res) => {
//               console.log('res', res);
//               return true;
//             })
//             .catch((error) => {});
//         })
//         .catch((error) => {});
//     }
//   },

//   async downloadAndShareFile(file, onShareSuccess, onShareFailure) {
//     const shareFile = (filePath, fileName, mime) => {
//       console.log('files', filePath);

//       const shareFile = {
//         title: fileName,
//         url: filePath,
//         type: mime,
//       };

//       console.log('--- ', shareFile);
//       Share.open(shareFile)
//         .then((res) => {
//           console.log('shared file ', res, onShareSuccess);
//           onShareSuccess();
//         })
//         .catch((err) => {
//           console.log(err);
//           onShareFailure();
//         });
//     };

//     if (await checkFilePermissions(Platform.OS)) {
//       const { linkSource, fileName, mime } = file;
//       const filePath = `${RNFetchBlob.fs.dirs.DownloadDir}/${fileName}`;
//       const exists = await RNFetchBlob.fs.exists(filePath);

//       if (!exists) {
//         await RNFetchBlob.config({
//           addAndroidDownloads: {
//             useDownloadManager: true,
//             title: fileName,
//             description: 'File is being downloaded',
//             mime,
//             mediaScannable: true,
//             notification: true,
//             path: filePath,
//           },
//         }).fetch('GET', linkSource);
//       }
//       shareFile(`file://${filePath}`, fileName, mime);
//     }
//   },

//   async shareTextMessages(text, onShareScreenSuccess, onSharefailure) {
//     const shareOptions = {
//       title: '',
//       url: text,
//     };
//     Share.open(shareOptions).then(onShareScreenSuccess).catch(onSharefailure);
//   },

//   async downloadAndShareFile(file, onShareSuccess, onShareFailure) {
//     const shareFile = (filePath, fileName, mime) => {
//       console.log('Utkarsha files', filePath);

//       const shareFile = {
//         title: fileName,
//         url: filePath,
//         type: mime,
//       };

//       console.log('Utkarsha --- ', shareFile);
//       Share.open(shareFile)
//         .then((res) => {
//           console.log('shared file ', res, onShareSuccess);
//           onShareSuccess();
//         })
//         .catch((err) => {
//           console.log(err);
//           onShareFailure();
//         });
//     };

//     if (await checkFilePermissions(Platform.OS)) {
//       const { linkSource, fileName, mime } = file;
//       const filePath = `${RNFetchBlob.fs.dirs.DownloadDir}/${fileName}`;
//       const exists = await RNFetchBlob.fs.exists(filePath);

//       if (!exists) {
//         await RNFetchBlob.config({
//           addAndroidDownloads: {
//             useDownloadManager: true,
//             title: fileName,
//             description: 'File is being downloaded',
//             mime,
//             mediaScannable: true,
//             notification: true,
//             path: filePath,
//           },
//         }).fetch('GET', linkSource);
//       }
//       shareFile(`file://${filePath}`, fileName, mime);
//     }
//   },

//   async shareTextMessages(text, onShareScreenSuccess, onSharefailure) {
//     const shareOptions = {
//       title: '',
//       url: text,
//     };
//     Share.open(shareOptions).then(onShareScreenSuccess).catch(onSharefailure);
//   },
// };
