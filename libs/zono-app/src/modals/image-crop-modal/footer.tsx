import { ScrollView, TouchableOpacity, View } from 'react-native';
import { UploadFile } from '../../types';
import { colors, globalStyles } from '../../styles';
import { ImageBox } from './image-box';
import { Text } from '../../common';
import Icon from 'react-native-easy-icon';
import { Strings } from '../../locales';
import { isIos } from '@zonofi/common';

interface FooterProps {
  onSubmit: () => void;
  images?: UploadFile[];
  currentImgIndex?: number;
  onUpdateCurrentImgIndex?: (index: number) => void;
  onRemoveImage: (id: string) => void;
  showRemoveButton?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onSubmit,
  images,
  currentImgIndex,
  onUpdateCurrentImgIndex,
  onRemoveImage,
  showRemoveButton,
}) => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.p16,
        isIos() ? globalStyles.pB50 : globalStyles.pB30,
        globalStyles.gap16,
        {
          backgroundColor: colors['lightTheme'].black,
        },
      ]}
    >
      <ScrollView
        horizontal
        style={[globalStyles.alignSelfCenter]}
        contentContainerStyle={[
          globalStyles.pT16,
          globalStyles.gap6,
          globalStyles.alignItemsCenter,
        ]}
      >
        {images
          ?.filter((item) => !item.isArchive)
          ?.map((item, index) => (
            <ImageBox
              key={index}
              item={item}
              index={index}
              currentImageIndex={currentImgIndex!}
              onUpdateCurrentImgIndex={onUpdateCurrentImgIndex}
              onLongPress={onRemoveImage}
              showRemoveButton={showRemoveButton}
            />
          ))}
      </ScrollView>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <Text
          style={[
            globalStyles.borderRd2,
            globalStyles.ttHovesMedium14,
            globalStyles.pV4,
            globalStyles.pH6,
            {
              color: colors['lightTheme'].white,
              backgroundColor: colors['lightTheme'].blackOlive,
            },
          ]}
        >
          {Strings.ADD_PRODUCT}
        </Text>
        <TouchableOpacity
          onPress={onSubmit}
          style={[
            globalStyles.borderRd50,
            globalStyles.p8,
            { backgroundColor: colors['lightTheme'].brandiesBlue },
          ]}
        >
          <Icon
            name={'send'}
            type={'ionicon'}
            size={16}
            color={colors['lightTheme'].white}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
