import { ContactItem } from '@zonofi/common';
import { View, StyleSheet } from 'react-native';
import { Text } from '../text';
import { Avatar } from '../avatar';
import { chatStyles } from '@zonofi/chats-common';
import { TouchableEvent } from '../touchable-event';

interface ContactViewParams {
  contacts: ContactItem[];
  onLongPress: () => void;
  templateName?: string;
}

export const ContactView: React.FC<ContactViewParams> = ({
  contacts = [],
  onLongPress = () => {},
  templateName = '',
}) => {
  const avatarContacts = contacts.slice(0, 3);
  const remainingCount = contacts.length - 2;

  return (
    <TouchableEvent style={styles.contactcontainer} onLongPress={onLongPress}>
      <View style={styles.avatarsContainer}>
        {avatarContacts.map((item, index) => {
          return (
            <View
              key={index}
              style={[
                styles.avatarWrapper,
                {
                  marginLeft: index === 0 ? 0 : -35,
                  zIndex: avatarContacts.length - index,
                },
              ]}
            >
              <Avatar
                id={item.phoneNumber || '-'}
                size={'small'}
                title={item.displayName || '-'}
                variant={'user'}
              />
            </View>
          );
        })}
      </View>

      <Text
        style={[chatStyles.fontRegular14Primary, styles.contactText]}
        numberOfLines={2}
      >
        {contacts[0]?.displayName}
        {contacts[1] ? `, ${contacts[1]?.displayName}` : ''}
        {contacts.length > 2 ? ` & ${remainingCount} other` : ''}
      </Text>
    </TouchableEvent>
  );
};

const styles = StyleSheet.create({
  contactcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarsContainer: {
    flexDirection: 'row',
    marginRight: 2,
  },
  avatarWrapper: {
    overflow: 'hidden',
    position: 'relative',
  },
  contactText: {
    flexShrink: 1,
    flexWrap: 'wrap',
  },
});
