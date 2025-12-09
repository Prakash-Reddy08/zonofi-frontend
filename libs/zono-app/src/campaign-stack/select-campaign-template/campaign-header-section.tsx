import { TemplateComponent } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { Image, ImageSourcePropType, View } from 'react-native';
import { CampaignTemplateMessageBody } from './campaign-template-message';
import { PNGS } from '../../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';

interface CampaignHeaderSectionProps {
  header: TemplateComponent;
}

export const CampaignHeaderSection: React.FC<CampaignHeaderSectionProps> = ({
  header,
}) => {
  return (
    <View>
      {header?.format === 'IMAGE' && (
        <Image
          source={PNGS.EmptyCard as ImageSourcePropType}
          resizeMode={'cover'}
          style={[
            globalStyles.borderRd10,
            {
              height: ACTUAL_HEIGHT * 0.09,
              width: ACTUAL_WIDTH * 0.41,
            },
          ]}
        />
      )}

      {!!header?.text && (
        <View
          style={[
            globalStyles.p8,
            globalStyles.borderRd5,
            { backgroundColor: colors['lightTheme'].teaGreen },
          ]}
        >
          <CampaignTemplateMessageBody text={header.text} />
        </View>
      )}
    </View>
  );
};
