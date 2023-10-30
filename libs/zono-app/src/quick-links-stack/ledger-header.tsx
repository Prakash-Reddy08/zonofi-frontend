import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';

interface LedgerHeaderProps {
  goBack: () => void;
  showSearchModal: () => void;
  showFilter: () => void;
  showDownloadModal: () => void;
}

const ICON_SIZE = 25;

export const LedgerHeader: React.FC<LedgerHeaderProps> = ({
  goBack,
  showDownloadModal,
  showFilter,
  showSearchModal,
}) => {
  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].midnightBlue },
        globalStyles.bottomBorderR12,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH12,
        globalStyles.pV12,
      ]}
    >
      <View style={[globalStyles.flexRowAlFlexStart]}>
        <TouchableOpacity onPress={goBack} style={[globalStyles.mH4]}>
          <Icon
            name="left"
            type="antdesign"
            size={ICON_SIZE}
            color={colors['lightTheme'].secondary}
          />
        </TouchableOpacity>
        <Text
          style={[
            globalStyles.poppinSemiBold18,
            globalStyles.mL2,
            { color: colors['lightTheme'].textTertiary },
          ]}
        >
          {Strings.LEDGER}
        </Text>
      </View>
      <View style={[globalStyles.flexRowAlCenter]}>
        <TouchableOpacity onPress={showSearchModal}>
          <Icon
            type="feather"
            name="search"
            size={ICON_SIZE}
            color={colors['lightTheme'].secondary}
            style={[globalStyles.mH12]}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={showFilter}>
          <Icon
            name="sliders"
            type="font-awesome"
            size={ICON_SIZE}
            color={colors['lightTheme'].secondary}
            style={[globalStyles.mH12]}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={showDownloadModal}>
          <Icon
            name="download"
            type="feather"
            size={ICON_SIZE}
            color={colors['lightTheme'].secondary}
            style={[globalStyles.mH12]}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
