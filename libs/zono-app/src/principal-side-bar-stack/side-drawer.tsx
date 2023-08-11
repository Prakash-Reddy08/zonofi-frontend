import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import { Text, TouchableOpacity, View } from 'react-native';
import { Avatar } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Strings } from '../constants';

interface SideDrawerProps {
  props: DrawerContentComponentProps;
}

const WORKSPACES = [
  {
    img: 'https://picsum.photos/200',
    header: 'Sun Pharma',
    sub: 'C0ZNNKH0DO',
  },
  {
    img: 'https://picsum.photos/200',
    header: 'Abbott Laboratorie',
    sub: 'C0ZNNKH0DO',
  },
  {
    img: 'https://picsum.photos/200',
    header: 'Mankind Pharma',
    sub: 'C0ZNNKH0DO',
  },
  {
    img: 'https://picsum.photos/200',
    header: 'AstraZeneca',
    sub: 'C0ZNNKH0DO',
  },
  {
    img: 'https://picsum.photos/200',
    header: 'Alkem Laboratories Ltd',
    sub: 'C0ZNNKH0DO',
  },
];
export const SideDrawer: React.FC<SideDrawerProps> = ({ props }) => {
  return (
    <SafeAreaView style={[globalStyles.flex1]}>
      <DrawerContentScrollView {...props} stickyHeaderIndices={[0]}>
        <View
          style={[
            globalStyles.mH12,
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold18,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.PRINCIPALS}
          </Text>
        </View>
        {WORKSPACES.map((workspace, index) => (
          <TouchableOpacity
            key={index}
            style={[globalStyles.flexRowAlCenter, globalStyles.mV12]}
            onPress={() => {}}
          >
            <Avatar.Image
              source={{
                uri: workspace.img,
              }}
              size={40}
              style={[globalStyles.mH12]}
            />
            <View style={[globalStyles.flexColumn]}>
              <Text
                style={[
                  globalStyles.poppinMedium16,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {workspace.header}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {workspace.sub}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </DrawerContentScrollView>
    </SafeAreaView>
  );
};
