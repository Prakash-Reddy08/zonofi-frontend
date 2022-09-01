// import RNFS from 'react-native-fs';
import moment from 'moment';
import { convertIntTo4DigitStr } from './index';

let RNFS = {};

export const copyImageToZonoMediaSent = async (localPath, user) => {
  // return localPath;
  const zonoMediaSentPath = `${RNFS.ExternalStorageDirectoryPath}/CMApp/${user.id}/media/sent`;
  // const isPathExists = await RNFS.exists(zonoMediaSentPath);
  // if (!isPathExists) {
  // await RNFS.mkdir(zonoMediaSentPath);
  // }

  RNFS.mkdir(zonoMediaSentPath);
  console.log('zonoPath', zonoMediaSentPath);

  const date = new Date();
  const formattedDate = moment(date).format('YYYYMMDD');
  let sequence;
  console.log('formattedDate', formattedDate);
  console.log('userDate', user.date);
  if (formattedDate === user.date) {
    console.log('enter 1');
    sequence = user.sentSequence;
  } else {
    console.log('enter 2');
    sequence = 0;
  }
  let fileExt;
  console.log('LocalPath', localPath);
  if (localPath.startsWith('content')) {
    fileExt = 'jpg';
  } else {
    const lastIndex = localPath.lastIndexOf('.');
    fileExt = localPath.substr(lastIndex + 1);
  }
  const sentSequence = convertIntTo4DigitStr(sequence + 1);

  const zonoMediaPath = `${zonoMediaSentPath}/IMG-${formattedDate}-ZO-${sentSequence}.${fileExt}`;
  console.log('checkImagecopy', localPath, zonoMediaPath);
  RNFS.copyFile(localPath, zonoMediaPath);
  // realmDispatch(
  //   userActions.updateUser({
  //     id: user.id,
  //     sentSequence: sequence + 1,
  //     date: formattedDate,
  //   })
  // );

  return zonoMediaPath;
};

export const getZonoMediaPathForDownload = async (
  localPath,
  contentUrl,
  user,
  isImageSent,
) => {
  const zonoMediaReceivedPath = `${RNFS.ExternalStorageDirectoryPath}/CMApp/${user.id}/media/received`;
  const zonoMediaSentPath = `${RNFS.ExternalStorageDirectoryPath}/CMApp/${user.id}/media/sent`;
  let dataNameObj = '';
  // sent Image Deleted
  if (isImageSent) {
    const isPathExists = await RNFS.exists(zonoMediaSentPath);
    if (!isPathExists) {
      await RNFS.mkdir(zonoMediaSentPath);
    }
    const isUrlOld = isImageUrlOldVersion(contentUrl);
    if (isUrlOld) {
      dataNameObj = contentUrl.split('/');
      contentUrl = `/${dataNameObj[dataNameObj.length - 1]}`;
    }
    //  const fileNameObj = contentUrl.split('://');
    //  const zonoMediaFinalPath = fileNameObj[fileNameObj.length - 1];
    const zonoMediaFinalPath = `${zonoMediaSentPath}/${contentUrl}`;
    console.log('checkPah76', zonoMediaFinalPath);
    return zonoMediaFinalPath;
  }

  const zonoMediaPath = zonoMediaReceivedPath;

  const isPathExists = await RNFS.exists(zonoMediaPath);
  if (!isPathExists) {
    await RNFS.mkdir(zonoMediaPath);
  }
  // received Image Deleted
  const isImageReceivedDeleted =
    localPath !== '' && localPath.includes(user.id);
  console.log('isDeleted', isImageReceivedDeleted);
  if (isImageReceivedDeleted) {
    const fileNameObj = localPath.split('://');
    const zonoMediaFinalPath = fileNameObj[fileNameObj.length - 1];
    return zonoMediaFinalPath;
  }
  console.log('zonoPath', zonoMediaPath);
  // new sent,received Image
  const { sequence, formattedDate } = getImageSequenceAndDate(
    user,
    isImageSent,
  );
  const sequenceStr = convertIntTo4DigitStr(sequence + 1);
  const lastIndex = contentUrl.lastIndexOf('.');
  const fileExt = contentUrl.substr(lastIndex + 1);
  const zonoMediaFinalPath = `${zonoMediaPath}/IMG-${formattedDate}-ZO-${sequenceStr}.${fileExt}`;
  console.log('new images', zonoMediaFinalPath);
  // await realmDispatch(
  //   userActions.updateUser({
  //     _id: user._id,
  //     receivedSequence: sequence + 1,
  //     date: formattedDate,
  //   })
  // );
  return zonoMediaFinalPath;
};

export const getImageSequenceAndDate = (user, isImageSent) => {
  let sequence;
  const date = new Date();
  const formattedDate = moment(date).format('YYYYMMDD');
  if (formattedDate === user.date) {
    sequence = isImageSent ? user.sentSequence : user.receivedSequence;
  } else {
    sequence = 0;
  }
  return { sequence, formattedDate };
};

export const getImageSentSequenceForHistory = (user, historySequenceUrl) => {
  const { sequence, formattedDate } = getImageSequenceAndDate(user, true);
  let sequenceNum = 0;
  let sequenceSplitArr = historySequenceUrl.split('-');
  const historySequenceFormattedDate = sequenceSplitArr[1];
  console.log('HSFormatdate', historySequenceFormattedDate);
  const isSameDate = formattedDate === historySequenceFormattedDate;
  if (isSameDate) {
    const sequencePath = sequenceSplitArr[sequenceSplitArr.length - 1];
    sequenceSplitArr = sequencePath.split('.');
    sequenceNum =
      Number(sequenceSplitArr[0]) > sequence
        ? Number(sequenceSplitArr[0])
        : sequence;
    console.log('HISTORY IMAGE SEQUENCE', sequenceNum);
  } else {
    sequenceNum = 0;
  }
  return { sequence: sequenceNum, formattedDate };
};

export const isImageUrlOldVersion = (contentUrl) => {
  if (contentUrl.startsWith('file') || contentUrl.startsWith('/')) {
    return true;
  }
  return false;
};
