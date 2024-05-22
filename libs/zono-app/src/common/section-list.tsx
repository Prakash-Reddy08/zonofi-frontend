import { FlashList, FlashListProps } from '@shopify/flash-list/src';

interface SectionListProps<T>
  extends Omit<FlashListProps<T>, 'data' | 'renderItem'> {
  renderTitle: (item: string, index?: number) => JSX.Element;
  renderListItem: (item: T, index?: number) => JSX.Element;
  sections: {
    title: string;
    data: T[];
  }[];
}

export const SectionList = <T,>({
  renderTitle,
  renderListItem,
  sections,
  ...flashListProps
}: SectionListProps<T>) => {
  const DATA = sections.flatMap((section) => [section.title, ...section.data]);
  const renderItem = ({ item, index }) => {
    if (typeof item === 'string') {
      // Rendering header
      return renderTitle(item, index);
    } else {
      // Render item
      return renderListItem(item, index);
    }
  };

  return (
    <FlashList
      data={DATA}
      {...flashListProps}
      renderItem={renderItem}
      getItemType={(item) => {
        // To achieve better performance, specify the type based on the item
        return typeof item === 'string' ? 'sectionHeader' : 'row';
      }}
    />
  );
};
