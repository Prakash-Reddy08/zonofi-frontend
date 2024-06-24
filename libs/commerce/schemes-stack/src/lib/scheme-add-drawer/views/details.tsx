import React, { useContext, useMemo, useState } from 'react';
import { TextField } from '@mui/material';
import {
  Location,
  Product,
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { RadioButton, ThemeContext } from '@zonofi/shared';
import { SchemeDetails } from '../model';

interface SchemeAddDrawerDetailsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | null | Location[], key: string) => any;
  onContinue: () => any;
}

export const SchemeAddDrawerDetails: React.FC<SchemeAddDrawerDetailsProps> = ({
  schemeDetails,
  onChange,
  onContinue,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [viewBlocks, setViewBlocks] = useState<string[]>(['name']);
  const [editingInput, setEditingInput] = useState<'name' | 'code' | 'type'>(
    'name'
  );

  const [fetchCfas, fetchCfasResponse] = useLazyGetAllLocationsQuery();

  const onChangeInput = (
    val: string | Product | null | Location[],
    key: 'name' | 'code' | 'type'
  ) => {
    setEditingInput(key);
    onChange(val, key);
  };

  const onOpenCfasDropdown = () => {
    fetchCfas({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
    });
  };

  const onSearchCfas = (val: string) => {
    fetchCfas({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
      searchKey: val,
    });
  };

  const schemeTypeOptions = [
    { value: 'discount', label: 'Discount' },
    { value: 'freeProduct', label: 'Free Product' },
  ];

  return (
    <div className="scheme-add-drawer-details scheme-drawer-section">
      <div className="scheme-add-input-wrapper fade-in-bottom">
        <span
          className="scheme-add-input-label"
          style={{ ...theme.fontConfig.semiBold }}
        >
          Enter the Scheme Name
        </span>
        <div className="scheme-add-inputs">
          <TextField
            variant="outlined"
            inputProps={{
              style: { fontSize: 14 },
              maxLength: 50,
            }}
            InputLabelProps={{ style: { fontSize: 14 } }}
            InputProps={{
              sx: { borderRadius: '10px' },
            }}
            label={'Scheme Name'}
            name={'name'}
            id={'name'}
            required={true}
            onChange={(e) => onChangeInput(e?.target?.value, 'name')}
            value={schemeDetails?.name}
            style={{
              // flex: 1,
              marginLeft: 5,
              marginRight: 5,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
            error={false}
          />
          {editingInput === 'name' && (
            <button
              style={theme.fontConfig.semiBold}
              onClick={() => {
                setEditingInput('code');
                setViewBlocks((prevState) => [...prevState, 'code']);
              }}
              className="scheme-add-inputs-btn"
            >
              Next
            </button>
          )}
        </div>
      </div>
      {viewBlocks?.includes('code') && (
        <div className="scheme-add-input-wrapper fade-in-bottom">
          <span
            className="scheme-add-input-label"
            style={{ ...theme.fontConfig.semiBold }}
          >
            Enter the Scheme Code
          </span>
          <div className="scheme-add-inputs">
            <TextField
              variant="outlined"
              inputProps={{
                style: { fontSize: 14 },
                maxLength: 50,
              }}
              InputLabelProps={{ style: { fontSize: 14 } }}
              InputProps={{
                sx: { borderRadius: '10px' },
              }}
              label={'Scheme Code'}
              name={'code'}
              id={'code'}
              required={true}
              onChange={(e) => onChangeInput(e?.target?.value, 'code')}
              value={schemeDetails?.code}
              style={{
                // flex: 1,
                marginLeft: 5,
                marginRight: 5,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              error={false}
            />
            {editingInput === 'code' && (
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => {
                  setEditingInput('type');
                  setViewBlocks((prevState) => [...prevState, 'type']);
                }}
                className="scheme-add-inputs-btn"
              >
                Next
              </button>
            )}
          </div>
        </div>
      )}
      {viewBlocks?.includes('type') && (
        <div className="scheme-add-input-wrapper fade-in-bottom">
          <span
            className="scheme-add-input-label"
            style={{ ...theme.fontConfig.semiBold }}
          >
            What type of scheme you want to create?
          </span>
          <div className="scheme-add-inputs">
            {schemeTypeOptions?.map((type) => (
              <RadioButton
                isSelected={schemeDetails?.type === type?.value}
                onPress={() => onChange(type?.value, 'type')}
                text=""
                component={
                  <span style={{ ...theme.fontConfig.regular }}>
                    {type?.label}
                  </span>
                }
              />
            ))}

            <button
              style={{
                ...theme.fontConfig.semiBold,
                marginLeft: 5,
              }}
              onClick={onContinue}
              className="scheme-add-inputs-btn"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
