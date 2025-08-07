import React, { useRef } from 'react';
import { Box } from '@mui/material';
import { ZoInputText, ZoSelect, ZoInputTextArea } from '@zonofi/zo-components';
import { globalStyles } from '@zonofi/shared';
import { CampaignMessage, CampaignDataProps } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import './campaign-form.scss';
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
> = ({ item, index, campaignData, onChange, setData }) => {
  const textFieldWrapperRef = useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (textFieldWrapperRef.current && item?.isActive) {
      const input = textFieldWrapperRef.current.querySelector('input'); // Find the input element
      if (input) {
        input.focus();
      }
    }
  }, [campaignData]);

  return (
    <>
      {item?.msgId?.includes('customTemplate') ? (
        <>
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
            className="campaign-template-dropDown"
          >
            <span
              className={`input_text__title ${
                item?.isActive ? 'input_label_text_focused' : ''
              }`}
              style={{ ...globalStyles.mR8, minWidth: 32 }}
            >
              {`{{${index + 1}}}`}
              <span className="input_text__asterisk">*</span>
            </span>
            <div style={{ minWidth: '90.2%', maxWidth: '90.2%' }}>
              <ZoSelect
                value={
                  Object.values(CampaignMessage)?.includes(
                    item?.value as CampaignMessage
                  )
                    ? item?.value
                    : item?.id === CampaignMessage.CUSTOM_MESSAGE
                    ? CampaignMessage.CUSTOM_MESSAGE
                    : ''
                }
                options={Object.values(CampaignMessage)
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
                  ?.map((option) => ({
                    value: option,
                    label: option,
                  }))}
                placeholder="Select"
                onSelectValue={(value) => {
                  const updatedData = campaignData?.messages?.map((x) => {
                    // Match by msgId for updates
                    if (x?.msgId === item?.msgId) {
                      return {
                        ...x,
                        id: value,
                        value:
                          value === CampaignMessage.CUSTOM_MESSAGE ? '' : value,
                        isActive: true,
                      };
                    }
                    return { ...x, isActive: false };
                  });
                  setData(updatedData ?? []);
                  onChange('messages', updatedData);
                }}
                singleSelect={true}
                required={true}
                disabled={false}
                // focusInput={item?.isActive}
                onFocus={() => {
                  const updatedData = campaignData?.messages?.map((x) => {
                    if (x?.msgId === item?.msgId) {
                      return {
                        ...x,
                        isActive: true,
                      };
                    }
                    return { ...x, isActive: false };
                  });
                  setData(updatedData ?? []);
                  onChange('messages', updatedData);
                }}
                onBlur={() => {
                  const updatedData = campaignData?.messages?.map((x) => {
                    return { ...x, isActive: false };
                  });
                  setData(updatedData ?? []);
                  onChange('messages', updatedData);
                }}
              />
            </div>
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
            >
              <ZoInputTextArea
                focusInput={item?.isActive}
                value={item?.value}
                placeholder={`Enter Text`}
                maxRows={4}
                onChange={(e) => {
                  const updatedData = campaignData?.messages?.map((x) => {
                    if (x?.msgId === item?.msgId) {
                      return {
                        ...x,
                        value: e.target.value?.replace('\n', ''),
                        isActive: true,
                      };
                    }
                    return { ...x, isActive: false };
                  });
                  setData(updatedData ?? []);
                  onChange('messages', updatedData);
                }}
                inputFieldProps={{
                  value: item?.value,
                  maxLength: 250,
                }}
                inputTextAreaStyle={{
                  height: 'auto',
                  minHeight: '60px',
                  overflow: 'scroll',
                }}
                required={true}
                onFocus={() => {
                  const updatedData = campaignData?.messages?.map((x) => {
                    if (x?.msgId === item?.msgId) {
                      return {
                        ...x,
                        isActive: true,
                      };
                    }
                    return { ...x, isActive: false };
                  });
                  setData(updatedData ?? []);
                  onChange('messages', updatedData);
                }}
                onBlur={() => {
                  const updatedData = campaignData?.messages?.map((x) => {
                    return { ...x, isActive: false };
                  });
                  setData(updatedData ?? []);
                  onChange('messages', updatedData);
                }}
              />
            </Box>
          )}
        </>
      ) : null}
    </>
  );
};
