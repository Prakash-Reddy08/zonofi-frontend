import { StyleSheet, View, TextInput, TextStyle } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { renderTextWithLinks } from '@zonofi/chats-native';

interface CampaignTemplateMessageBodyProps {
  text: string;
  customStyles?: {
    regular: TextStyle;
    highlight: TextStyle;
  };
  needInstruction?: boolean;
  onMessagePartPress?: (key: string) => void;
  onCustomMessageChange?: (text: string, key: string) => void;
  selectedHighlightedKey: string;
  bodyPartKeysData?: {
    key: string;
    label: string;
    value: string;
  }[];
}

export const CampaignTemplateMessageBody: React.FC<
  CampaignTemplateMessageBodyProps
> = ({
  text,
  customStyles,
  needInstruction = false,
  onMessagePartPress,
  onCustomMessageChange,
  selectedHighlightedKey = '',
  bodyPartKeysData = [],
}) => {
  if (text.length === 0) return null;

  // Remove asterisks
  const cleanedText = text.replace(/\*/g, '');
  // Split text into parts (normal text and highlighted text)
  const parts: string[] = cleanedText.split(/(\{\{.*?\}\})/);

  return (
    <Text style={[styles.body]}>
      {parts.map((part, index) => {
        if (part.startsWith('{{') && part.endsWith('}}')) {
          const matchingData = bodyPartKeysData.find(
            (data) => data.key === part
          );
          const isSelectedKey = part === selectedHighlightedKey;

          // Render TextInput for custom_message label only for selected key
          if (isSelectedKey && matchingData?.label === 'custom_message') {
            return (
              <View key={index}>
                <TextInput
                  style={[
                    globalStyles.ttHovesRegular16,
                    globalStyles.pH4,
                    globalStyles.pV0,
                    {
                      height: 20,
                      width: ACTUAL_WIDTH - 70,
                      color: colors['lightTheme'].primaryTextBlack,
                    },
                  ]}
                  placeholder="Enter your custom message"
                  onChangeText={(text) => onCustomMessageChange?.(text, part)}
                  placeholderTextColor={colors['lightTheme'].ashGray}
                  autoFocus
                />
              </View>
            );
          }

          // Render the part if it has a value in bodyPartKeysData
          if (matchingData?.label) {
            return (
              <Text
                key={index}
                style={[styles.highlight, customStyles?.highlight]}
                onPress={() => onMessagePartPress?.(part)}
              >
                {`{[${matchingData.label}]}`}
              </Text>
            );
          }

          // Default rendering if no value in bodyPartKeysData
          return (
            <Text
              key={index}
              style={[styles.highlight, customStyles?.highlight]}
              onPress={() => onMessagePartPress?.(part)}
            >
              {renderTextWithLinks(part)}
              {needInstruction && ` ${Strings.CLICK_ADD_TEXT} `}
            </Text>
          );
        } else {
          return (
            <Text key={index} style={[styles.regular, customStyles?.regular]}>
              {renderTextWithLinks(part)}
            </Text>
          );
        }
      })}
    </Text>
  );
};

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: 4,
    lineHeight: 20,
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  link: {
    textDecorationLine: 'underline',
  },
  highlight: {
    ...globalStyles.ttHovesMedium12,
    color: colors['lightTheme'].lynxBlue,
  },
  regular: {
    ...globalStyles.ttHovesRegular12,
    color: colors['lightTheme'].primaryTextBlack,
  },
});
