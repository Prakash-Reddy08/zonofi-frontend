import React, { useEffect } from 'react';
import {
  PrincipalSelectionCard,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  StatusBar,
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const demoArrayObjects = [
  {
    id: 'af4df806-8f68-42f6-8254-61161aa53bab',
    principalWorkspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
    clientWorkspaceId: 'c90529c5-09d1-4366-ba5f-77d38dd5c71b',
    spaceName: 'Waghmare Foods',
    code: 'waghmareFoods',
    dlNumber: 'A1234B12C',
    selected: true,
    teamMember: { name: 'Gowtham.M', mobile: '0916161616161', profilePic: '' },
  },
  {
    id: 'bc6e2f36-1b23-4c9c-bcc3-f6fc7e492a7f',
    principalWorkspaceId: '34567890-abcd-efgh-ijkl-mnopqrstuvwx',
    clientWorkspaceId: 'defghijklmnop-qrstuv-wxyz-1234567890',
    spaceName: 'Suruchi Spices',
    code: 'suruchiSpices',
    dlNumber: 'B5678C34D',
    selected: false,
    teamMember: { name: 'Jagadeesh', mobile: '0987654321098', profilePic: '' },
  },
  {
    id: '98765432-abcd-efgh-ijkl-mnopqrstuvwx',
    principalWorkspaceId: '09876543-abcd-efgh-ijkl-mnopqrstuvwx',
    clientWorkspaceId: 'ab1cd2ef-gh3i-jk4l-mn5o-pq6r-st7u-vw8x-9012',
    spaceName: 'Tech Solutions Inc.',
    code: 'techSolutions',
    dlNumber: 'C9012D34E',
    selected: false,
    teamMember: { name: 'John Doe', mobile: '0123456789012', profilePic: '' },
  },
];

export const PrincipleInviteScreen = () => {
  const insets = useSafeAreaInsets();
  return (
    <>
      <StatusBar
        backgroundColor={colors['lightTheme'].header}
        barStyle="dark-content"
      />
      <View style={{ flex: 1, marginTop: insets.top }}>
        <View
          style={{ marginTop: 46, paddingHorizontal: 32, marginBottom: 20 }}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold24,
              { color: colors['lightTheme'].black },
            ]}
          >
            {'Sellers Invitations'}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {'You have '}
            <Text style={{ color: colors['lightTheme'].secondaryBlack }}>
              {'2 invites,'}
            </Text>
            {' connect with them to sync the data.'}
          </Text>
        </View>

        <FlatList
          data={demoArrayObjects}
          renderItem={({ item, index }) => (
            <PrincipalSelectionCard
              isLastItem={index === 0}
              isFirstItem={index === demoArrayObjects?.length - 1}
              item={item}
              requireMidComp={false}
              requireWhatsappComp={false}
            />
          )}
        />

        <TouchableOpacity style={{ bottom: 20 }}>
          <Text
            style={[
              globalStyles.ttHovesRegular16,
              {
                color: colors['lightTheme'].brandiesBlue,
                textAlign: 'center',
                textDecorationLine: 'underline',
              },
            ]}
          >
            {Strings.LET_ME}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
