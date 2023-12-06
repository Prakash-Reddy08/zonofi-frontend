import React from 'react';
import { colors, fontConfig } from '@zonofi/shared';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import TermsAndConditions from './terms-and-conditions';
import PrivacyPolicy from './privacy-policy';
import { Divider } from 'react-native-paper';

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

export const TermsAndConditionsScreen = () => {
  const tabs = [
    { label: 'Terms & Conditions', content: <TermsAndConditions /> },
    { label: 'Privacy Policies', content: <PrivacyPolicy /> },
  ];
  const [selectedTab, setSelectedTab] = React.useState(0);

  return (
    <View style={styles.container}>
      <View style={[styles.row, { marginBottom: 20 }]}>
        <Text style={styles.bold24}>Terms and Policies</Text>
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
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white.color,
    width: '100%',
    height: '100%',
    alignSelf: 'center',
    paddingVertical: 32,
    paddingHorizontal: 40,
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
