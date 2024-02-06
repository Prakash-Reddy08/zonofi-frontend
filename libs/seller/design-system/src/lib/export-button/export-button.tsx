import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { useJsonToCsv } from 'react-json-csv';

interface ExportButtonProps {
  test?: any;
  data: Array<any>;
  // Add any props if needed
}

const ExportButton: React.FC<ExportButtonProps> = ({ data }) => {
  const { theme } = useContext(ThemeContext);
  const { saveAsCsv } = useJsonToCsv();

  // Component logic goes here

  const fields = {
    sku: 'SKU Code',
    name: 'Product Title',
    pts: 'PTS',
    ptr: 'PTR',
    currentStock: 'Current Stock',
    margin: 'Margin',
    packSize: 'Pack Size',
  };

  const filename = 'ProductData';

  return data.length > 0 ? (
    <TouchableOpacity
      onPress={async () => {
        saveAsCsv({ data, fields, filename });
      }}
      style={[{ padding: 10 }]}
    >
      <Text
        style={[
          theme.fontConfig.medium,
          {
            fontSize: 14,
            color: theme?.table.underline,
          },
        ]}
      >
        Export as CSV
      </Text>
    </TouchableOpacity>
  ) : (
    <></>
  );
};

export default ExportButton;
