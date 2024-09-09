import React from 'react';
import { TouchableOpacity, View, StatusBar } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { Text } from './text';

interface ActionsHeaderProps {
  title: string;
  goBack?: () => void;
  showSearchModal?: () => void;
  showFilter?: () => void;
  showDownloadModal?: () => void;
}

const ICON_SIZE = 25;

export const ActionsHeader: React.FC<ActionsHeaderProps> = ({
  title,
  goBack,
  showDownloadModal,
  showFilter,
  showSearchModal,
}) => {
  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].header },
        globalStyles.bottomBorderR12,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH12,
        globalStyles.pV12,
      ]}
    >
      <StatusBar backgroundColor={colors['lightTheme'].grey25Opacity} />
      <View style={[globalStyles.flexRowAlFlexStart]}>
        {!_.isUndefined(goBack) && (
          <TouchableOpacity onPress={goBack} style={[globalStyles.mH4]}>
            <Icon
              name="left"
              type="antdesign"
              size={ICON_SIZE}
              color={colors['lightTheme'].iconThree}
            />
          </TouchableOpacity>
        )}
        <Text
          style={[
            globalStyles.ttHovesDemiBold18,
            globalStyles.mL2,
            { color: colors['lightTheme'].textFive },
          ]}
        >
          {title}
        </Text>
      </View>
      <View style={[globalStyles.flexRowAlCenter]}>
        {showSearchModal && (
          <TouchableOpacity onPress={showSearchModal}>
            <Icon
              type="feather"
              name="search"
              size={ICON_SIZE}
              color={colors['lightTheme'].iconSecondary}
              style={[globalStyles.mH12]}
            />
          </TouchableOpacity>
        )}
        {showFilter && (
          <TouchableOpacity onPress={showFilter}>
            <Icon
              name="sliders"
              type="font-awesome"
              size={ICON_SIZE}
              color={colors['lightTheme'].iconSecondary}
              style={[globalStyles.mH12]}
            />
          </TouchableOpacity>
        )}
        {showDownloadModal && (
          <TouchableOpacity onPress={showDownloadModal}>
            <Icon
              name="download"
              type="feather"
              size={ICON_SIZE}
              color={colors['lightTheme'].iconSecondary}
              style={[globalStyles.mH12]}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
