import { useContext } from 'react';
import { ColumnConfig, ColumnKey, PrincipalSchemesColumnKey } from '../types';
import { ThemeContext } from '../contexts/ThemeContext';
import { Tooltip } from '../tool-tip/tool-tip';
import { TexWithImage } from '../text-with-image/text-with-image';

export const useReactTableCell = (
  columnConfig: Record<ColumnKey, ColumnConfig>
) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  // const getSvgComponent = (icon: string) => {
  //   return (
  //     <img
  //       alt={icon}
  //       src={icon}
  //       style={{
  //         marginLeft: '5px',
  //         alignSelf: 'center',
  //         width: 20,
  //         height: 20,
  //       }}
  //     />
  //   );
  // };
  const defaultColor = theme.text.primary;
  const columColors: Partial<Record<PrincipalSchemesColumnKey, string>> = {
    schemeCode: theme.table.underline,
  };

  const renderCell = (
    data: { row: any },
    columnKey: PrincipalSchemesColumnKey,
    color: string,
    onClick?: () => void,
    index?: number
  ) => {
    const original = data?.row.original;
    const { field, isAdditional, alignment } = columnConfig[columnKey];

    // const value = getValue(original, field);
    const value: any = original[field];

    if (isAdditional) {
      return null;
    }

    const standardTextStyle = (color: string) => ({
      fontSize: 16,
      color,
      fontFamily: theme.fontConfig.regular.fontFamily,
      textDecoration: field === 'poNo' ? 'underline' : undefined,
    });

    const standardCellStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: alignment ? alignment : 'flex-start',
      paddingLeft: index === 0 ? 10 : 0,
      alignItems: 'center',
    };
    switch (field) {
      case 'toolTip':
        return (
          <Tooltip
            title={value.title}
            bgColor={value.bgColor}
            image={value.image}
            textColor={value.color}
            text={value.text}
          />
        );
      case 'textWithImage':
        return <TexWithImage title={value.title} image={value.image} />;
      case 'addToCart':
        return <AddToCart selectedOrder={value.addToCart} isScheme={true} />;
      default:
        return (
          <div style={standardCellStyle} onClick={onClick}>
            <p style={standardTextStyle(color)}>{value}</p>
          </div>
        );
    }
  };

  const sortByColumns = (headerText: string) => {
    const key = Object.keys(columnConfig).find(
      (k) => columnConfig[k as ColumnKey].name === headerText
    ) as ColumnKey;
    setSortBy(columnConfig[key]?.sortField || '');
  };

  const handleSort = (headerText: string) => {
    sortByColumns(headerText);
    setSortDirection(sortDirection === 'ASC' ? 'DESC' : 'ASC');
  };
  const columns = Object.keys(columnConfig).map((id, i) => {
    const key = id as PrincipalSchemesColumnKey;
    return {
      id,
      header: () => tableHeader(columnConfig[key], handleSort),
      cell: (data: { row: Row }) =>
        renderCell(data, key, columColors[key] || defaultColor, undefined, i),
    };
  });

  return {};
};
