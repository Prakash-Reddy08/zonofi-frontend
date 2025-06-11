import { View, Text } from 'react-native';
import React, { useContext } from 'react';
import { Divider } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { I18nNamespace } from '@zonofi/i18n';
import { InfoTooltip } from '../info-tooltip/info-tooltip';
import { ThemeContext } from '../contexts/ThemeContext';

export interface DetailsSectionProps {
  heading: string | JSX.Element;
  divider?: boolean;
  value?: JSX.Element | JSX.Element[];
  style?: object;
  tooltip?: {
    path: string[];
    dataKey: string;
    namespace: I18nNamespace;
  };
}

export const DetailsSection: React.FC<DetailsSectionProps> = ({
  heading,
  divider,
  value,
  style,
  tooltip,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[
        { marginBottom: 8, padding: '16px', paddingBottom: '12px' },
        style,
      ]}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 2,
          paddingBottom: 8,
        }}
      >
        {typeof heading === 'string' ? (
          <Text
            style={[
              styles.heading,
              {
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: '#000',
              },
            ]}
          >
            {heading}
          </Text>
        ) : (
          heading
        )}
        {tooltip && (
          <InfoTooltip
            namespace={tooltip.namespace}
            path={tooltip.path}
            title={tooltip.dataKey}
          />
        )}
      </View>
      {value}
      {divider && (
        <Divider
          style={{
            // backgroundColor: theme.highlight.divider.primary,
            backgroundColor: '#DFE0E0',
            height: 1,
            marginVertical: 16,
          }}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  heading: {
    fontSize: 14,
    paddingLeft: 0,
  },
});

export default DetailsSection;
