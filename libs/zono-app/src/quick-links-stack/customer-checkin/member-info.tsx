import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Avatar, Text } from '../../common';

interface MemberInfoProps {
  name: string;
  roleType?: string;
}

export const MemberInfo: React.FC<MemberInfoProps> = ({ name, roleType }) => (
  <View style={[globalStyles.flexRowAlCenter]}>
    <Avatar title={name} />
    <View>
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {name}
      </Text>
      {!!roleType && (
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            {
              color: colors['lightTheme'].textSecondary,
            },
          ]}
        >
          {roleType}
        </Text>
      )}
    </View>
  </View>
);
