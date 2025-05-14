import { StyleSheet, TextStyle, TouchableOpacity } from 'react-native';
import { Text } from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { renderTextWithLinks } from '@zonofi/chats-native';
import { getBodyPartKeysData, useAppSelector } from '@zonofi/seller-rtk-store';
import { isIos } from '@zonofi/common';

interface CampaignTemplateMessageBodyProps {
  text: string;
  customStyles?: {
    regular: TextStyle;
    highlight: TextStyle;
  };
  needInstruction?: boolean;
  onMessagePartPress?: (key: string) => void;
}

export const CampaignTemplateMessageBody: React.FC<
  CampaignTemplateMessageBodyProps
> = ({ text, customStyles, needInstruction = false, onMessagePartPress }) => {
  const bodyPartKeysData: { key: string; label: string; value: string }[] =
    useAppSelector(getBodyPartKeysData) ?? [];

  if (text.length === 0) return null;

  // Remove asterisks
  const cleanedText = text.replace(/\*/g, '');
  // Split text into parts (normal text and highlighted text)
  const parts: string[] = cleanedText.split(/(\{\{.*?\}\})/);

  return (
    <Text style={[styles.body]}>
      {parts.map((part, index) => {
        if (part.startsWith('{{') && part.endsWith('}}')) {
          const matchingData = bodyPartKeysData?.find(
            (data) => data.key === part
          );

          // Render TextInput for custom_message label
          if (matchingData?.label === 'custom_message') {
            if (matchingData.value !== 'Custom Message') {
              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => onMessagePartPress?.(part)}
                  hitSlop={globalStyles.campaignTemplateHitslop}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.highlight, customStyles?.highlight]}>
                    {`${matchingData.value}`}
                  </Text>
                </TouchableOpacity>
              );
            } else {
              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => onMessagePartPress?.(part)}
                  hitSlop={globalStyles.campaignTemplateHitslop}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.highlight, customStyles?.highlight]}>
                    {renderTextWithLinks(part)}
                    {needInstruction && ` ${Strings.CLICK_ADD_TEXT} `}
                  </Text>
                </TouchableOpacity>
              );
            }
          }

          // Render the part if it has a label (excluding custom_message case)
          if (matchingData?.label) {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => onMessagePartPress?.(part)}
                hitSlop={globalStyles.campaignTemplateHitslop}
                activeOpacity={0.7}
              >
                <Text style={[styles.highlight, customStyles?.highlight]}>
                  {`{[${matchingData.label}]}`}
                </Text>
              </TouchableOpacity>
            );
          }

          // Default rendering if no label
          return (
            <TouchableOpacity
              key={index}
              onPress={() => onMessagePartPress?.(part)}
              hitSlop={globalStyles.campaignTemplateHitslop}
              activeOpacity={0.7}
            >
              <Text style={[styles.highlight, customStyles?.highlight]}>
                {renderTextWithLinks(part)}
                {needInstruction && ` ${Strings.CLICK_ADD_TEXT} `}
              </Text>
            </TouchableOpacity>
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
    marginLeft: isIos() ? 5 : 0,
    marginTop: isIos() ? 5 : 0,
  },
  regular: {
    ...globalStyles.ttHovesRegular12,
    color: colors['lightTheme'].primaryTextBlack,
  },
});
