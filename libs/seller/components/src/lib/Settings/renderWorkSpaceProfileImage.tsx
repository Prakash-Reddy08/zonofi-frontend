import React, { useContext, useState } from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { isWeb, imageTitle, mediaService } from '@zonofi/seller-helpers';
import CustomAvatar from '../CustomAvatar';
import _isEmpty from 'lodash/isEmpty';
import { ThemeContext } from '@zonofi/shared';

export default (props) => {
  const { workspaceData, updateWorkspaceDetails } = props;
  const theme2 = useTheme();
  const { fonts } = theme2;
  const [images, setImages] = useState([]);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const pickImage = async () => {
    // removed seller store
    // const media = await mediaService.pickImagesWeb();
    // setImages(media);
    // onUpload(media);
  };

  const onUpload = async (media) => {
    const mediaItem = {
      contentUrl: `${workspaceData.id}.${media[0].mime.split('/')[1]}`,
      workspaceId: workspaceData?.id,
      mimeType: media[0]?.mime,
      localPath: media[0]?.path,
      destination: 'workspacesProfile',
    };
    // const isUploaded =  await mediaService.uploadMediaWeb(mediaItem);
    // if(isUploaded){
    //   await updateWorkspaceDetails({
    //     workspaceId: workspaceData?.id,
    //     profilePic: 'profile.png'
    //   })
    // }
  };
  return (
    <View>
      {images.length ? (
        <TouchableOpacity
          style={[isWeb() ? styles.imageStyle : styles.imageMobileStyle]}
          onPress={pickImage}
        >
          <Image
            style={styles.imageView}
            source={{
              uri: images[0]?.path ?? images[0]?.uri,
            }}
            resizeMode="cover"
          />
          <View style={styles.addImageStyle}>
            <Icon
              type="material"
              name="camera-alt"
              style={styles.editIconStyle}
            />
          </View>
        </TouchableOpacity>
      ) : (
        <View>
          {_isEmpty(workspaceData?.profilePic) ? (
            <TouchableOpacity
              style={[isWeb() ? styles.imageStyle : styles.imageMobileStyle]}
              onPress={pickImage}
            >
              <View
                style={[
                  styles.imageView,
                  {
                    backgroundColor: theme.enableEdit
                      ? '#34353e'
                      : theme.linearGradient.secondary,
                  },
                ]}
              >
                <Text
                  style={[fonts.regular, { color: '#1ec17f', fontSize: 51 }]}
                >
                  {imageTitle(workspaceData?.spaceName, 1)}
                </Text>
              </View>
              <View style={styles.addImageStyle}>
                <Icon
                  type="material"
                  name="camera-alt"
                  style={[
                    styles.editIconStyle,
                    { color: theme.enableEdit ? '#000' : '#00C17F' },
                  ]}
                />
              </View>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[isWeb() ? styles.imageStyle : styles.imageMobileStyle]}
              onPress={pickImage}
            >
              <CustomAvatar
                style={[
                  styles.imageView,
                  {
                    backgroundColor: theme.enableEdit
                      ? '#34353e'
                      : theme.linearGradient.secondary,
                  },
                ]}
                userName={workspaceData?.spaceName}
                source={workspaceData?.profilePic}
                title={imageTitle(workspaceData?.spaceName)}
                skipDownload={true}
              />
              <View style={styles.addImageStyle}>
                <Icon
                  type="material"
                  name="camera-alt"
                  style={[
                    styles.editIconStyle,
                    { color: theme.enableEdit ? '#000' : '#00C17F' },
                  ]}
                />
              </View>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  imageView: {
    width: '102rem',
    height: '102rem',
    borderRadius: '51rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: '#34353e',
    marginBottom: '15rem',
  },
  imageStyle: {
    width: '102rem',
    height: '102rem',
    // alignSelf: 'center',
    marginBottom: '15rem',
  },
  imageMobileStyle: {
    width: '102rem',
    height: '102rem',
    alignSelf: 'center',
    marginBottom: '15rem',
  },
  addImageStyle: {
    position: 'absolute',
    bottom: '4rem',
    right: '-4rem',
    backgroundColor: '#87e2bd',
    width: '28rem',
    height: '28rem',
    borderRadius: '14rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIconStyle: {
    color: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16rem',
    alignSelf: 'center',
    marginLeft: '2rem',
    marginTop: '2rem',
  },
});
