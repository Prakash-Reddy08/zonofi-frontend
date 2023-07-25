import { CustomSearchBar } from '@zonofi/seller-design-system';
import { SearchDropDown, ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface CreateReturnSearchProps {
  handleSearch: (type: string) => void;
  renderSearchCard: (type: string) => JSX.Element;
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
            onSelect={(id) =>
              setSelectedCategory(
                options
                  .find((x) => x.id === id)
                  ?.mainText?.toLocaleLowerCase() ?? ''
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
          handleKeyEnter={() => handleSearch(selectedCategory)}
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
          {renderSearchCard(selectedCategory)}
        </View>
      )}
    </View>
  );
};

export default CreateReturnSearch;
