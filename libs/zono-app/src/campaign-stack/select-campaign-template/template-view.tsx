import { TouchableOpacity, View } from 'react-native';
import { Text } from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { TemplateComponentTypeEnum } from './interface ';
import { WhatsappTemplateData } from '@zonofi/seller-rtk-store';
import { CampaignHeaderSection } from './campaign-header-section';
import { CampaignCarouselSection } from './campaign-carousel-section';
import { CampaignTemplateMessageBody } from './campaign-template-message';

interface TemplateViewProps {
  template: WhatsappTemplateData;
  onTemplatePress: (template: WhatsappTemplateData) => void;
}

const TEMPLATE_WIDTH = 186;
export const TemplateView: React.FC<TemplateViewProps> = ({
  template,
  onTemplatePress,
}) => {
  const bodyPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.body
  );

  const carouselPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.carousel
  );

  const headerPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.header
  );
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.gap8,
        globalStyles.borderRd6,
        globalStyles.mB12,
        globalStyles.pV8,
        globalStyles.pH8,
        {
          backgroundColor: colors['lightTheme'].white,
          width: TEMPLATE_WIDTH,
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
        {Strings.DEFAULT_TEMPLATE}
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
