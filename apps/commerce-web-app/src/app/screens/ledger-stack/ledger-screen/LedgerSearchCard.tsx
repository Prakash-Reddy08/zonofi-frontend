import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import Parser from 'html-react-parser';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';

interface Props {
 docNumber: string;
 date: string;
};

export const LedgerSearchCard: React.FC<Props> = ({
    docNumber,
    date
}) => {
    const {theme} = useContext(ThemeContext);
  return (
    <SearchCard
      left={
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={{
              fontSize: 16,
              color: theme.text.primary,
            }}
          >
        {Parser(`Document Number: ${docNumber} | Date: ${date}`)}
          </Text>
        </View>
      }
      enableDivider={false}
    />
  );
};

