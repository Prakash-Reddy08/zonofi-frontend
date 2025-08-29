import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Switch, Text } from '../../common';
import { useState } from 'react';

interface CampaignReviewSwitchCardProps {
  title: string;
  description?: string;
  defaultOn?: boolean;
  children?: React.ReactNode;
}

export const CampaignReviewSwitchCard: React.FC<
  CampaignReviewSwitchCardProps
> = ({ title, description, defaultOn = false, children }) => {
  const [enabled, setEnabled] = useState<boolean>(defaultOn);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => setEnabled(!enabled)}
      style={[
        globalStyles.p16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].black },
            ]}
          >
            {title}
          </Text>
          <View
            style={[
              globalStyles.p4,
              globalStyles.borderRd4,
              { backgroundColor: colors['lightTheme'].snowColor },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesRegular10,
                { color: colors['lightTheme'].black },
              ]}
            >
              {'Optional'}
            </Text>
          </View>
        </View>

        <Switch
          value={enabled}
          onValueChange={() => setEnabled(!enabled)}
          defaultStyles={{
            bgColor: colors['lightTheme'].snowColor,
            headColor: colors['lightTheme'].dimGray,
          }}
          activeStyles={{
            bgColor: colors['lightTheme'].limeGreen,
            headColor: colors['lightTheme'].white,
          }}
          containerWidth={32}
        />
      </View>
      {description && (
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mT4,
            globalStyles.lineHeight20,
            { color: colors['lightTheme'].dimGray },
          ]}
        >
          {description}
        </Text>
      )}

      {enabled && children}
    </TouchableOpacity>
  );
};
