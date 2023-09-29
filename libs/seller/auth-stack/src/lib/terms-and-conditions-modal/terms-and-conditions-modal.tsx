import { Z_SVGS } from '@zonofi/seller-design-system';
import { colors, fontConfig } from '@zonofi/shared';
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import TermsAndConditions from './terms-and-conditions';
import PrivacyPolicy from './privacy-policy';

/* eslint-disable-next-line */
export interface TermsAndConditionsModalProps {
  show: boolean;
  onClose: () => void;
}

interface TabProps {
  text: string;
  isSelected: boolean;
  onPress: () => void;
}

const Tab = (props: TabProps) => {
  const { text, isSelected, onPress } = props;
  return (
    <TouchableOpacity
      style={[
        styles.tab,
        {
          borderBottomColor: isSelected
            ? colors.royalOrange.color
            : 'transparent',
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.bold16,
          {
            color: isSelected
              ? colors.eerieBlack.teritiary
              : colors.gray.primary,
          },
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};

export const TermsAndConditionsModal: React.FC<
  TermsAndConditionsModalProps
> = ({ show, onClose }) => {
  const tabs = [
    { label: 'Terms & Conditions', content: <TermsAndConditions /> },
    { label: 'Privacy Policies', content: <PrivacyPolicy /> },
  ];
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    <Modal visible={show} transparent onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.container}>
          <View style={[styles.row, { marginBottom: 20 }]}>
            <Text style={styles.bold24}>Terms and Policies</Text>
            <TouchableOpacity onPress={onClose}>
              <Image
                source={{ uri: Z_SVGS.CloseIcon, height: 32, width: 32 }}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.tabNav}>
            {tabs.map((tab, index) => (
              <Tab
                key={index}
                text={tab.label}
                isSelected={selectedTab === index}
                onPress={() => setSelectedTab(index)}
              />
            ))}
          </View>
          <Divider style={styles.divider} />
          {tabs[selectedTab].content}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  container: {
    backgroundColor: colors.white.color,
    width: wp(90),
    height: '90%',
    alignSelf: 'center',
    borderRadius: 22,
    paddingVertical: 32,
    paddingHorizontal: 40,
  },
  scrollContainer: {
    marginBottom: hp(3),
    marginHorizontal: wp(3),
    paddingHorizontal: wp(3),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bold16: { ...fontConfig.default.segoeSemiBold, fontSize: 16 },
  bold24: {
    ...fontConfig.default.segoeSemiBold,
    fontSize: 24,
    color: colors.eerieBlack.teritiary,
  },
  light32: {
    fontSize: 32,
    ...fontConfig.default.segoeSemiLight,
    color: colors.eerieBlack.teritiary,
    paddingVertical: 2,
  },
  regular18: {
    ...fontConfig.default.segoeRegular,
    fontSize: 18,
    color: colors.gray.primary,
    lineHeight: 22,
    paddingVertical: 2,
  },
  divider: {
    backgroundColor: colors.darkSilver.opacity20,
    height: 1,
    marginBottom: 8,
  },
  tab: {
    borderBottomWidth: 3,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabNav: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default TermsAndConditionsModal;
