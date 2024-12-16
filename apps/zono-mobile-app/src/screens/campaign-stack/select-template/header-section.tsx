import { MessageBody } from '@zonofi/chats-native';
import { TemplateComponent } from '@zonofi/seller-rtk-store';
import { globalStyles } from '@zonofi/zono-app';
import { Image } from 'react-native';
import { View } from 'react-native';

interface HeaderSectionProps {
  header: TemplateComponent;
}
export const HeaderSection: React.FC<HeaderSectionProps> = ({ header }) => {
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
          <MessageBody text={header.text} />
        </View>
      )}
    </View>
  );
};
