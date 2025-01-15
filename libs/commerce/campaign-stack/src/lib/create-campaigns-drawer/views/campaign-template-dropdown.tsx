import React, { useContext, useRef, useState } from 'react';
import {
  MenuItem,
  OutlinedInput,
  Radio,
  Select,
  TextField,
  Box,
  Menu,
} from '@mui/material';
import { GetString } from '@zonofi/zo-components';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import { CampaignMessage } from '@zonofi/seller-rtk-store';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { convertCamelCaseToRegularCase } from '@zonofi/common';
import _ from 'lodash';

interface CampaignTemplateDropDownProps {
  item: {
    id: string;
    value: string;
    msgId: string;
    isActive: boolean;
  };
  index: number;
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setData: (
    newData: {
      id: string;
      value: string;
      msgId: string;
      isActive: boolean;
    }[]
  ) => void;
}

export const CampaignTemplateDropDown: React.FC<
  CampaignTemplateDropDownProps
> = ({
  item,
  index,
  campaignData,
  onChange,
  setData,
}) => {
  const textFieldWrapperRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useContext(ThemeContext);
  const [openStates, setOpenStates] = useState<boolean[]>(
    campaignData?.messages?.map(() => false) || []
  );

  React.useEffect(() => {
    if (textFieldWrapperRef.current &&  item?.isActive) {
      const input = textFieldWrapperRef.current.querySelector('input'); // Find the input element
      if (input) {
        input.focus(); 
      }
    }
  }, [campaignData]);

  const CustomTextFieldProps = {
    '& .MuiInputLabel-root': {
      color: '#1D1D22',
      fontSize: 14,
      fontFamily: theme.fontConfig.regular.fontFamily,
      transform: 'translate(14px, 12px) scale(1)',
      '&.Mui-focused': {
        fontFamily: theme.fontConfig.semiBold.fontFamily,
        color: '#1D1D22',
        fontSize: 12,
        transform: 'translate(14px, -6px) scale(0.75)',
      },
      '&.MuiInputLabel-shrink': {
        transform: 'translate(14px, -6px) scale(0.75)',
      },
    },
  };

  const handleOpen = (index: number) => {
    const updatedStates = [...openStates];
    updatedStates[index] = true;
    setOpenStates(updatedStates);
  };

  const handleClose = (index: number) => {
    const updatedStates = [...openStates];
    updatedStates[index] = false;
    setOpenStates(updatedStates);
  };

  return (
    <>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
        }}
      >
        <GetString
          text={`{{${index + 1}}}*`}
          fontSize="14px"
          style={{ ...globalStyles.mR8, minWidth: 32 }}
        />
        <Select
          key={item?.msgId || index} // Unique key for Select
          labelId={`Enter {{${index + 1}}}`}
          value={
            Object.values(CampaignMessage)?.includes(
              item?.value as CampaignMessage
            )
              ? item?.value
              : item?.id === CampaignMessage.CUSTOM_MESSAGE
              ? CampaignMessage.CUSTOM_MESSAGE
              : ''
          }
          placeholder={`Select`}
          onChange={(e) => {
            const updatedData = campaignData?.messages?.map((x) => {
              // Match by msgId for updates
              if (x?.msgId === item?.msgId) {
                return {
                  ...x,
                  id: e.target.value,
                  value:
                    e.target.value === CampaignMessage.CUSTOM_MESSAGE
                      ? ''
                      : e.target.value,
                  isActive: true,
                };
              }
              return { ...x, isActive: false };
            });
            setData(updatedData ?? []);
            onChange('messages', updatedData);
          }}
          displayEmpty
          renderValue={(selected) =>
            !_.isEmpty(item?.id) ? (
              convertCamelCaseToRegularCase(selected) // Selected value
            ) : (
              <span style={{ color: '#8C8C8C' }}>Select</span>
            )
          }
          input={
            <OutlinedInput
              notched={false}
              sx={{ fontSize: 13, color: '#8C8C8C' }}
              placeholder="Select"
            />
          }
          onOpen={() => handleOpen(index)}
          onClose={() => handleClose(index)}
          className="text-input"
          MenuProps={{
            PaperProps: {
              style: {
                minWidth: '25%',
                maxWidth: '25%',
                fontSize: 13,
                maxHeight: 378,
              },
            },
          }}
          IconComponent={(props) => (
            <span
              {...props}
              style={{
                cursor: 'pointer',
                marginRight: 7,
                ...(openStates[index] ? { marginTop: -8 } : {}),
              }}
            >
              <img src={SHARED_SVGS.DownArrow} alt="dropdown-icon" />
            </span>
          )}
          sx={{
            minWidth: '90.2%',
            maxWidth: '90.2%',
            zIndex: 99999,
            borderRadius: '6px',
            fontSize: 14,
            height: '42px',
          }}
        >
          {Object.values(CampaignMessage)
            ?.filter(
              (x) =>
                !campaignData?.messages
                  ?.filter(
                    (y) =>
                      (y?.value as CampaignMessage.CUSTOM_MESSAGE) !==
                      CampaignMessage.CUSTOM_MESSAGE
                  )
                  ?.map((z) => z?.value)
                  ?.includes(x)
            )
            ?.map((option) => (
              <MenuItem key={option} value={option}>
                {convertCamelCaseToRegularCase(option)}
              </MenuItem>
            ))}
        </Select>
      </div>

      {item?.id === CampaignMessage.CUSTOM_MESSAGE && (
        <Box
          key={item?.msgId || index} // Ensure a unique key for React
          sx={{
            position: 'relative',
            width: '90.2%',
            maxWidth: '90.2%',
            marginLeft: '40px',
          }}
          ref={textFieldWrapperRef}
        >
          <TextField
            value={item?.value}
            InputLabelProps={{
              style: { fontSize: 14, lineHeight: '17px' },
            }}
            onChange={(e) => {
              const updatedData = campaignData?.messages?.map((x) => {
                // Match by msgId to ensure correct update
                if (x?.msgId === item?.msgId) {
                  return {
                    ...x,
                    value: e.target.value,
                    isActive: false
                  };
                }
                return {...x, isActive: false};
              });
              setData(updatedData ?? []);
              onChange('messages', updatedData);
            }}
            InputProps={{
              sx: {
                fontSize: 14,
                color: '#1F1F1F',
                height: '42px',
              },
            }}
            placeholder={`Enter Text`}
            variant="outlined"
            fullWidth
            className="text-input"
            sx={CustomTextFieldProps}
          />
        </Box>
      )}
    </>
  );
};
