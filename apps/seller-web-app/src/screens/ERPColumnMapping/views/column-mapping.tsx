import React, { useContext } from 'react';
import { CustomHeader, Z_SVGS } from '@zonofi/seller-design-system';
import { AllInclusiveTable, ThemeContext } from '@zonofi/shared';
import { ListData } from '../hooks/use-erp-column-mapping';
import { ColumnMappingDropDown, TextPair } from '@zonofi/seller-components';
import { ERPGridView } from './grid-view';

interface ColumnMappingProps {
  isMapColumnDisable: boolean;
  onMapColumns: () => any;
  listData: ListData[];
  onSelectValue: (selectedIndex: number, selectedValue: any) => any;
  columns: any;
}

export const ColumnMapping: React.FC<ColumnMappingProps> = ({
  isMapColumnDisable,
  onMapColumns,
  listData,
  onSelectValue,
  columns,
}) => {
  const { theme } = useContext(ThemeContext);

  const getData = () => {
    return listData?.map((item, index) => {
      return {
        sNo: index + 1,
        masterColumns: (
          <div className="erp-mapping-master-column">
            <TextPair firstText={item?.masterColumn} secondText={item?.type} />
            <img src={Z_SVGS.RightArrow} />
          </div>
        ),
        fileColumns: (
          <ColumnMappingDropDown
            options={top100Films}
            value={item?.selectedFileColumn}
            onChange={(e, selectedValue) => {
              console.log('onChange: ', e, index, selectedValue);
              onSelectValue(index, selectedValue);
            }}
            itemIndex={index}
          />
        ),
      };
    });
  };

  console.log('listData: ', listData);
  console.log('component rerendering -------------');

  return (
    <div className="erp-sync-column-mapping">
      <div className="erp-sync-column-mapping-map">
        <div className="erp-sync-column-mapping-custom-header">
          <CustomHeader
            customHeight={50}
            left={['heading']}
            right={[]}
            heading={{
              text: 'Column Mapping',
            }}
            subHeading={{
              text: 'Map Zotok master data columns with Xml file columns',
            }}
          />
        </div>
        <div className="erp-sync-column-mapping-body">
          <AllInclusiveTable columns={columns} data={getData() || []} />
        </div>
        <div className="erp-column-mapping-footer">
          <div></div>
          <div
            className="erp-column-mapping-footer-btns"
            style={theme.fontConfig.semiBold}
          >
            <div
              className={`erp-footer-btn-primary ${
                isMapColumnDisable && 'erp-footer-btn-disabled'
              }`}
              onClick={onMapColumns}
              aria-disabled={isMapColumnDisable}
            >
              Map Now
            </div>
          </div>
        </div>
      </div>
      <div className="erp-sync-column-mapping-preview">
        <div className="erp-sync-column-mapping-custom-header">
          <CustomHeader
            customHeight={50}
            left={['heading']}
            right={[]}
            heading={{
              text: 'Preview',
            }}
            subHeading={{
              text: 'Preview of the column mapping and its data',
            }}
          />
        </div>
        <div className="erp-sync-column-mapping-grid">
          <ERPGridView />
        </div>
      </div>
    </div>
  );
};

const top100Films = [
  { label: 'The Shawshank Redemption', value: '1994' },
  { label: 'The Godfather', value: '1972' },
  { label: 'The Godfather: Part II', value: '1974' },
  { label: 'The Dark Knight', value: '2008' },
  { label: 'Léon: The Professional', value: '1994' },
  { label: 'Spirited Away', value: '2001' },
  { label: 'Saving Private Ryan', value: '1998' },
  { label: 'Once Upon a Time in the West', value: '1968' },
  { label: 'American History X', value: '1998' },
  { label: 'Interstellar', value: '2014' },
  { label: 'Casablanca', value: '1942' },
  { label: 'City Lights', value: '1931' },
  { label: 'Psycho', value: '1960' },
  { label: 'The Green Mile', value: '1999' },
  { label: 'The Intouchables', value: '2011' },
  { label: 'Modern Times', value: '1936' },
  { label: 'North by Northwest', value: '1959' },
  { label: 'Vertigo', value: '1958' },
  { label: 'Amadeus', value: '1984' },
  { label: 'To Kill a Mockingbird', value: '1962' },
  { label: 'Toy Story 3', value: '2010' },
  { label: 'Logan', value: '2017' },
  { label: 'Full Metal Jacket', value: '1987' },
  { label: 'Dangal', value: '2016' },
  { label: 'The Sting', value: '1973' },
  { label: '2001: A Space Odyssey', value: '1968' },
  { label: "Singin' in the Rain", value: '1952' },
  { label: 'Toy Story', value: '1995' },
  { label: 'Bicycle Thieves', value: '1948' },
  { label: 'The Kid', value: '1921' },
  { label: 'Inglourious Basterds', value: '2009' },
  { label: 'Snatch', value: '2000' },
  { label: '3 Idiots', value: '2009' },
  { label: 'Monty Python and the Holy Grail', value: '1975' },
];
