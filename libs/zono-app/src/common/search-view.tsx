import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { Text, View } from 'react-native';
import { Strings } from '../constants';
import { FlatList } from 'react-native';
import Icon from 'react-native-easy-icon';

interface SearchViewProps {
  recentSearches: string[];
}
export const SearchView: React.FC<SearchViewProps> = ({ recentSearches }) => {
  return (
    <Animated.View
      entering={SlideInDown.duration(300)}
      exiting={SlideOutDown.duration(300)}
      style={[globalStyles.flex1]}
    >
      <View
        style={[
          globalStyles.flex1,
          globalStyles.m8,
          globalStyles.borderRd8,
          globalStyles.p12,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <Text
          style={[
            globalStyles.poppinMedium10,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {Strings.RECENT_SEARCH}
        </Text>
        <FlatList
          data={recentSearches}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
              <Icon
                name="back-in-time"
                type="entypo"
                color={colors['lightTheme'].grey}
                size={16}
              />
              <Text
                style={[
                  globalStyles.poppinMedium16,
                  globalStyles.mL8,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {item}
              </Text>
            </View>
          )}
        />
      </View>
    </Animated.View>
  );
};
