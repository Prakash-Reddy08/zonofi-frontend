import React, { useState } from 'react';
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  Pressable,
  View,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import InviteModal from '../InviteModal';

interface InviteProps {
  setModalVisible?: (visible: boolean) => void;
  principalName: string;
}

const PendingInvite: React.FC<InviteProps> = ({
  setModalVisible,
  principalName,
}) => {
  const capitalizePrincipalName =
    principalName[0]?.toUpperCase() + principalName.slice(1);
  return (
    <TouchableOpacity onPress={() => setModalVisible(true)}>
      <LinearGradient
        colors={['#CF4938', '#E85B49']}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 1 }}
        style={styles.sectionWrapper}
      >
        <View style={styles.leftSection}>
          <Text style={styles.snackBarSubTitle}>
            You have a pending invite from {capitalizePrincipalName}, please
            click here to connect with {capitalizePrincipalName}’s Digital
            Network.
          </Text>
          <Icon
            name="keyboard-arrow-right"
            color="#fff"
            size={18}
            onPress={() => setModalVisible(true)}
            type={'material'}
          />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  leftSection: {
    flexBasis: '98%',
    marginLeft: 12,
    display: 'flex',
    flexDirection: 'row',
    height: '100%',
    width: '100%',
    justifyContent: 'space-between',
  },
  snackBarSubTitle: {
    color: 'white',
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Fira Sans, Regular',
    fontWeight: '500',
  },
  sectionWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    width: '100%',
    height: '100%',
    // marginLeft: '7.25%',
    paddingVertical: 14,
  },
});

export default PendingInvite;
