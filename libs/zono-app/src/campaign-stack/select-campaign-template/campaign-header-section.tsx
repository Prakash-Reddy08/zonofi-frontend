import { TemplateComponent } from '@zonofi/seller-rtk-store';
import { globalStyles } from '../../styles';
import { Image, View } from 'react-native';
import { CampaignTemplateMessageBody } from './campaign-template-message';

interface CampaignHeaderSectionProps {
  header: TemplateComponent;
}
export const CampaignHeaderSection: React.FC<CampaignHeaderSectionProps> = ({
  header,
}) => {
  return (
    <View>
      {!!header?.url && (
        <Image
          source={{ uri: header?.url }}
          style={{
            height: 108,
            width: 160,
          }}
          resizeMode="cover"
        />
      )}
      {!!header?.text && (
        <View
          style={[
            globalStyles.p8,
            globalStyles.borderRd5,
            {
              backgroundColor: '#DBFBBD',
            },
          ]}
        >
          <CampaignTemplateMessageBody text={header.text} />
        </View>
      )}
    </View>
  );
};
