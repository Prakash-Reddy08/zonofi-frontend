import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import {
  colors,
  CustomerStackNavProps,
  fonts,
  globalStyles,
  ScreenWrapper,
  Strings,
  SVGS,
  TopHeader,
  useGetHeaderText,
} from '@zonofi/zono-app';
import { FlashList } from '@shopify/flash-list/src';
import { tagGroups } from './segments-data';

const SegmentsScreen: React.FC<CustomerStackNavProps<'SegmentsScreen'>> = ({
  navigation,
  route,
}) => {
  const { subHeaderText } = useGetHeaderText();

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  type RenderItemProps = {
    title: string;
    data: string[];
  };

  const RenderTagGroup: React.FC<RenderItemProps> = ({title, data}) => {
   return (
    <View style={[globalStyles.flex1,styles.card]}>
    <View style={[globalStyles.flex1, globalStyles.flexRow, globalStyles.justifyContentSpcbtwn,{marginHorizontal: 4}]}>
        <Text style={[globalStyles.ttHovesRegular16,styles.title]}>{title}</Text>
        <SVGS.Add />
    </View>
    <View style={styles.tagContainer}>
      {data.map((tag, index) => (
        <View key={index} style={styles.tag}>
          <Text style={[, { color: colors['lightTheme'].textPrimary }, globalStyles.ttHovesRegular14]}>{tag}</Text>
        </View>
      ))}
    </View>
  </View>
   )
  }

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={Strings.SEGMENTS_HEADERTEXT}
        onGoBack={onGoBack}
        subHeaderText={'SV Enterprises'}
      />

      <FlashList
        data={tagGroups}
        keyExtractor={(item) => item.title}
        estimatedItemSize={20}
        renderItem={({ item }) => (
         <RenderTagGroup title={item.title} data={item.data} />
        )}
      />
    </ScreenWrapper>
  );
};

export default SegmentsScreen;

const styles = StyleSheet.create({
  card: {
    padding: 12,
    margin: 10,
    backgroundColor: colors['lightTheme'].secondary,
    borderRadius: 12,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: colors['lightTheme'].textPrimary,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: colors['lightTheme'].snowColor,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    margin: 4,
  },
});
