import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
  useLazyGetZosyncSettingsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { MappingInputRow } from '../helpers/field-mapping';
import { SHARED_SVGS } from '@zonofi/shared';
const tallyConfigColumnConfig: Record<any, ColumnConfig> = {
  masterColumns: {
    name: 'Zotok Tax Rates',
    field: 'component',
  },
  arrow: {
    name: '',
    field: 'component',
  },
  fileColumn: {
    name: 'Your Tally Tax Rates',
    field: 'component',
  },
};
interface useTallyTaxMappingViewProps {
  mappedTaxRates: Record<string, string>;
  setMappedTaxRates: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
}
export const useTallyTaxMappingView = ({
  mappedTaxRates,
  setMappedTaxRates,
}: useTallyTaxMappingViewProps) => {
  const [getZosyncSettingsAPI, getZosyncSettingsAPIResponse] =
    useLazyGetZosyncSettingsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const [availableTaxRates, setAvailableTaxRates] = useState<string[]>([]);

  useEffect(() => {
    getZosyncSettingsAPI({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    if (getZosyncSettingsAPIResponse?.isSuccess) {
      setAvailableTaxRates(getZosyncSettingsAPIResponse?.data?.taxRates || []);
      const mappedTaxRates = getZosyncSettingsAPIResponse?.data?.tax_mapping;
      setMappedTaxRates(
        mappedTaxRates && Object.keys(mappedTaxRates).length > 0
          ? mappedTaxRates
          : { '': '' }
      );
    }
  }, [getZosyncSettingsAPIResponse]);

  const columns = useReactTableCell(
    tallyConfigColumnConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const filteredTaxRates = useMemo(() => {
    return availableTaxRates.filter((taxRate) => !mappedTaxRates[taxRate]);
  }, [availableTaxRates, mappedTaxRates]);
  const tableData = useMemo(() => {
    return Object.entries(mappedTaxRates).map(
      ([masterColumnName, fieldColumn]) => {
        return {
          masterColumns: (
            <ZoSelect
              options={filteredTaxRates.map((taxRate) => {
                return {
                  label: taxRate,
                  value: taxRate,
                };
              })}
              onSelectValue={(val) => {
                setMappedTaxRates((prev) => {
                  const newObject = { ...prev };
                  const curr = newObject[masterColumnName];
                  delete newObject[masterColumnName];
                  return {
                    ...newObject,
                    [val]: curr,
                  };
                });
              }}
              value={masterColumnName}
              placeholder="select"
            />
          ),
          arrow: <img src={Z_SVGS.RightArrow} alt="" />,
          fileColumn: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <MappingInputRow
                value={fieldColumn}
                onChange={(val) => {
                  setMappedTaxRates((prev) => {
                    return {
                      ...prev,
                      [masterColumnName]: val,
                    };
                  });
                }}
                error={false}
              />
              <ZoButton
                onClick={() => {
                  setMappedTaxRates((prev) => {
                    const newObj = { ...prev };
                    delete newObj[masterColumnName];
                    return newObj;
                  });
                }}
                variant="secondaryDanger"
                label={''}
                style={{
                  width: 'max-content',
                  border: 'none',
                }}
                startIcon={<img src={SHARED_SVGS.DeleteIconNew} />}
              />
            </div>
          ),
        };
      }
    );
  }, [mappedTaxRates, filteredTaxRates]);

  return {
    tableData,
    columns,
  };
};
