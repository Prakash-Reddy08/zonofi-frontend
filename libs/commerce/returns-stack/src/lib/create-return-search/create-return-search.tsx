import { CustomSearchBar } from '@zonofi/seller-design-system';
import { DropDownOptions, SearchDropDown, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface CreateReturnSearchProps {
  handleSearch: () => void;
  renderSearchCard: () => JSX.Element;
  showSearchCard: boolean;
  selectedCategory: string;
  onSelectCategory: (options: DropDownOptions[], id: string) => void;
}

export const CreateReturnSearch: React.FC<CreateReturnSearchProps> = ({
  handleSearch,
  renderSearchCard,
  showSearchCard,
  selectedCategory,
  onSelectCategory,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const options = [
    { id: '1', mainText: 'Batch' },
    { id: '2', mainText: 'Product' },
  ];

  return (
    <View style={{ flex: 1 }}>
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
            onSelect={(id) => onSelectCategory(options, id)}
            borderless={true}
            backgroundColor="#F0F0F0"
          />
        </View>
        <View
          style={{ width: 1, height: '100%', backgroundColor: theme.secondary }}
        />
        <CustomSearchBar
          multipleKeys={true}
          borderless={true}
          placeholderText={`Enter multiple ${selectedCategory} numbers, separating them by space`}
          handleKeyEnter={handleSearch}
        />
      </View>
      {showSearchCard && (
        <View
          style={{
            position: 'absolute',
            marginTop: 35,
            borderRadius: 6,
            shadowColor: '#000000',
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.29,
            shadowRadius: 10,
            elevation: 3,
            flex: 1,
            width: '90%',
            marginLeft: '10%',
            backgroundColor: theme.table.linearGradient.primary,
          }}
        >
          {renderSearchCard()}
        </View>
      )}
    </View>
  );
};

export default CreateReturnSearch;
