import { CustomSearchBar } from '@zonofi/seller-design-system';
import { SearchDropDown, ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface CreateReturnSearchProps {
  handleSearch: (type: 'batch' | 'product') => void;
  renderSearchCard: (type: 'batch' | 'product') => JSX.Element;
  showSearchCard: boolean;
}

export const CreateReturnSearch: React.FC<CreateReturnSearchProps> = ({
  handleSearch,
  renderSearchCard,
  showSearchCard,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [selectedCategory, setSelectedCategory] = useState('batch');

  const options = [
    { id: '1', mainText: 'Batch' },
    { id: '2', mainText: 'Product' },
  ];

  let searchCard;
  const handleSearchEnter = () => {
    if (selectedCategory === 'batch') {
      handleSearch('batch');
      searchCard = renderSearchCard('batch');
    } else {
      handleSearch('product');
      searchCard = renderSearchCard('product');
    }
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        borderWidth: 1,
        borderColor: theme.secondary,
        borderRadius: 4,
      }}
    >
      <View style={{ width: '10%', marginVertical: -5, borderRadius: 4 }}>
        <SearchDropDown
          optionList={options}
          disableSearch={true}
          onSelect={(id) =>
            setSelectedCategory(
              options.find((x) => x.id === id)?.mainText?.toLocaleLowerCase() ??
                ''
            )
          }
          borderless={true}
        />
      </View>
      <View
        style={{ width: 1, height: '100%', backgroundColor: theme.secondary }}
      />
      <CustomSearchBar
        multipleKeys={true}
        borderless={true}
        placeholderText={`Enter multiple ${selectedCategory} numbers, separating them by space`}
        handleKeyEnter={handleSearchEnter}
      />
      {showSearchCard && searchCard}
    </View>
  );
};

export default CreateReturnSearch;
