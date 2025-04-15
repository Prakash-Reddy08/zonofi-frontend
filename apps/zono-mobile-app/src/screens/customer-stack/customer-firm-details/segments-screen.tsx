import React from 'react';
import {
  colors,
  CustomerStackNavProps,
  ScreenWrapper,
  Strings,
  TopHeader,
  useGetHeaderText,
} from '@zonofi/zono-app';
import { FlashList } from '@shopify/flash-list/src';
import { tagGroups } from './segments-data';
import { SegmentsTagGroup } from './segments-tag-group';

export const SegmentsScreen: React.FC<CustomerStackNavProps<'SegmentsScreen'>> = ({
  navigation,
  route,
}) => {
  const { subHeaderText } = useGetHeaderText();

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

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
          <SegmentsTagGroup title={item.title} data={item.data} />
        )}
      />
    </ScreenWrapper>
  );
};

