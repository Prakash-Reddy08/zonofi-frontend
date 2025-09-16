import { TouchableOpacity, View } from 'react-native';
import { Text } from '../../common';
import { ACTUAL_WIDTH } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { WhatsappTemplateData } from '@zonofi/seller-rtk-store';
import { CampaignHeaderSection } from './campaign-header-section';
import { CampaignCarouselSection } from './campaign-carousel-section';
import { CampaignTemplateMessageBody } from './campaign-template-message';
import { TemplateComponentTypeEnum, processCampaignName } from '../helper';

interface TemplateViewProps {
  template: WhatsappTemplateData;
  onTemplatePress: (template: WhatsappTemplateData) => void;
}

export const TemplateView: React.FC<TemplateViewProps> = ({
  template,
  onTemplatePress,
}) => {
  const bodyPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.body,
  );

  const carouselPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.carousel,
  );

  const headerPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.header,
  );

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.gap8,
        globalStyles.borderRd8,
        globalStyles.mB12,
        globalStyles.pV8,
        globalStyles.pH8,
        {
          backgroundColor: colors['lightTheme'].white,
          width: ACTUAL_WIDTH * 0.45,
        },
      ]}
      onPress={() => onTemplatePress(template)}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          { color: colors['lightTheme'].black },
        ]}
      >
        {processCampaignName(template?.name)}
      </Text>
      {!!headerPart && <CampaignHeaderSection header={headerPart} />}
      {!!bodyPart && (
        <View>
          <CampaignTemplateMessageBody text={bodyPart.text} />
        </View>
      )}
      {!!carouselPart?.cards?.length && (
        <CampaignCarouselSection cards={carouselPart.cards} />
      )}
    </TouchableOpacity>
  );
};
