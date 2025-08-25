import { SharedIntent, useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { Image, StyleSheet, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { ACTUAL_WIDTH } from '../../constants';
import { TouchableOpacity } from 'react-native';
import { Text } from '../../common';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { SharedIntentActionType } from '../../types';
import { getDocTypeIcon, getFileExtension } from '@zonofi/chats-native';
import { Strings } from '../../locales';

interface SharedIntentViewProps {
  onClose: () => void;
  sharedIntent: SharedIntent;
  onPressItem: (type: SharedIntentActionType) => void;
}

export const SharedIntentView: React.FC<SharedIntentViewProps> = ({
  onClose,
  sharedIntent,
  onPressItem,
}) => {
  const fileIcon = getDocTypeIcon(getFileExtension(sharedIntent?.type));
  const isImage = sharedIntent?.uri?.includes('image');
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const actions = [
    {
      icon: <SVGS.CreateOrderSmall />,
      text: Strings.CREATE_ORDER,
      type: SharedIntentActionType.CREATE_ORDER,
    },
    {
      icon: <SVGS.InvoiceUploadSmall />,
      text: Strings.UPLOAD_AS_INVOICE,
      type: SharedIntentActionType.UPLOAD_INVOICE,
    },
    {
      icon: <SVGS.GalleryBlueSmall />,
      text: Strings.SEND_AS_IMAGE,
      type: SharedIntentActionType.SEND_IMAGE,
    },
  ];

  return (
    <View style={[globalStyles.flex1, globalStyles.pH20]}>
      <View style={[globalStyles.flexRowAlCenter, globalStyles.flex1]}>
        <TouchableOpacity onPress={onClose} style={globalStyles.flex1}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {Strings.CLOSE}
          </Text>
        </TouchableOpacity>
        <Text
          style={[
            globalStyles.flex1,
            globalStyles.ttHovesDemiBold16,
            globalStyles.textAlignCenter,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          {Strings.SHARE}
        </Text>
        <View style={globalStyles.flex1} />
      </View>
      {isImage ? (
        <Image
          source={{ uri: sharedIntent?.uri }}
          style={[
            styles.image,
            globalStyles.alignSelfCenter,
            {
              width: ACTUAL_WIDTH * 0.3,
              height: ACTUAL_WIDTH * 0.3,
              borderRadius: 12,
              marginTop: 24,
            },
          ]}
        />
      ) : (
        <View style={[globalStyles.alCentJcCenter, globalStyles.mT24]}>
          {fileIcon}
        </View>
      )}
      <Text
        style={[
          globalStyles.alignSelfCenter,
          globalStyles.mT26,
          globalStyles.mB12,
          globalStyles.ttHovesBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.lineHeight18,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {Strings.USE_X_TO.replace(
          'X',
          isImage
            ? 'IMAGE'
            : getFileExtension(sharedIntent?.type)?.toUpperCase(),
        )}
      </Text>
      <View
        style={[
          globalStyles.borderRd12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {actions
          .filter((_, index) => (isDistributor ? index === 2 : true))
          .map((item, index) => (
            <>
              <TouchableOpacity
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pL14,
                  globalStyles.pV16,
                ]}
                onPress={() => onPressItem(item.type)}
              >
                <View style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}>
                  <View
                    style={[
                      globalStyles.alCentJcCenter,
                      {
                        backgroundColor: colors['lightTheme'].cloudedPearl,
                      },
                      globalStyles.p12,
                      globalStyles.borderRd50,
                    ]}
                  >
                    {item.icon}
                  </View>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      {
                        color: colors['lightTheme'].primaryTextBlack,
                      },
                    ]}
                  >
                    {item.text}
                  </Text>
                </View>
                <Icon
                  type={'antdesign'}
                  name="right"
                  size={22}
                  color={colors['lightTheme'].midGrey}
                  style={[globalStyles.mR20]}
                />
              </TouchableOpacity>
              {index !== actions.length - 1 && (
                <Divider
                  style={[
                    globalStyles.dividerGray,
                    { backgroundColor: colors['lightTheme'].background },
                  ]}
                />
              )}
            </>
          ))}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    // width: 100,
    // height: 100,
    // backgroundColor: colors['lightTheme'].white,
    shadowColor: 'grey', // Shadow color
    shadowOffset: { width: 0, height: 3 }, // x = 0pt, y = 3pt
    shadowOpacity: 0.5, // Opacity of the shadow
    shadowRadius: 12, // Blur radius = 6pt
    elevation: 12, // For Android
  },
});
