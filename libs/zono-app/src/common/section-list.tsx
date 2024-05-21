import { FlashList, FlashListProps } from '@shopify/flash-list/src';

interface SectionListProps<T> extends FlashListProps<T> {
  renderTitle: (item: string) => JSX.Element;
}

export const SectionList = <T,>({
  renderTitle,
  renderItem,
  ...flashListProps
}: SectionListProps<T>) => {
  const renderListItem = ({ item, index }) => {
    if (typeof item === 'string') {
      // Rendering header
      return renderTitle(item);
    } else {
      // Render item
      return renderItem(item);
    }
  };

  return (
    <FlashList
      {...flashListProps}
      renderItem={renderListItem}
      getItemType={(item) => {
        // To achieve better performance, specify the type based on the item
        return typeof item === 'string' ? 'sectionHeader' : 'row';
      }}
    />
  );
};
