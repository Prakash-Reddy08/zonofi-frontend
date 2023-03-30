import React from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';

const ProgressiveInvoicesList = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { item } = props;

  const renderText = () => {
    const textColor =
      item.status === 'P'
        ? '#2a9ed4'
        : item.status === 'S'
        ? '#1ec17f'
        : '#e85b49';
    if (Array.isArray(item.messages)) {
      return item.messages.map((message) => {
        const statusText =
          item.status === 'P'
            ? 'In Progress'
            : item.status === 'S'
            ? 'Upload Successful'
            : message;
        return (
          <Text
            style={[
              fontSize.p10,
              fonts.italic,
              { color: textColor, lineHeight: 16 },
            ]}
          >
            {statusText}
          </Text>
        );
      });
    } else {
      const statusText =
        item.status === 'P'
          ? 'In Progress'
          : item.status === 'S'
          ? 'Upload Successful'
          : item.messages;
      return (
        <Text
          style={[
            fontSize.p10,
            fonts.italic,
            { color: textColor, lineHeight: 16 },
          ]}
        >
          {statusText}
        </Text>
      );
    }
  };

  console.log('data of progress invoices', item);
  return (
    <View
      style={{
        flexDirection: 'row',
        paddingVertical: 8,
        justifyContent: 'space-between',
      }}
    >
      <View style={{ flexDirection: 'row' }}>
        <Icon type="antdesign" name="filetext1" size={24} color="white" />
        <View style={{ justifyContent: 'center', paddingLeft: 5 }}>
          <Text style={[fontSize.p0, fonts.regular, { color: colors.white }]}>
            {item.name}{' '}
          </Text>
          {renderText()}
        </View>
      </View>
      {item.status === 'S' && (
        <Icon
          type="feather"
          name="check"
          size={14}
          color="#00c17f"
          style={{ alignItems: 'center' }}
        />
      )}
      {item.status === 'F' && (
        <Icon
          type="ionicon"
          name="close-outline"
          size={14}
          color="#e85b49"
          style={{ alignItems: 'center' }}
        />
      )}
    </View>
  );
};

export default ProgressiveInvoicesList;
