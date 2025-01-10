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
          const partContent = part.slice(2, -2);
          const isNumeric = !isNaN(Number(partContent));

          if (partContent === 'custom_message') {
            return (
              <View>
                <TextInput
                  key={index}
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
          return (
            <Text
              key={index}
              style={[styles.highlight, customStyles?.highlight]}
              onPress={() => onMessagePartPress?.(part)}
            >
              {renderTextWithLinks(part)}
              {needInstruction && isNumeric && ` ${Strings.CLICK_ADD_TEXT} `}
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
