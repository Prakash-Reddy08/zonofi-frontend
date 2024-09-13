import { MenuItem, Select, SelectChangeEvent } from '@mui/material';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import { DatePickerInput } from 'react-native-paper-dates';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { ChatMobileLayout } from '../../../../chat-mobile-layout/chat-mobile-layout';
import { TemplatePreviewBubble } from '../../create-campaigns/template-preview-bubble';
import { PriceListItemForPayload } from '../chat-action-send-prices-drawer-new';

export interface SendPriceListConfigurationBodyProps {
  onChangeDate: (val: any) => void;
  isGlobal: boolean;
  setIsGlobal: (val: boolean) => void;
  notes: string;
  setNotes: (val: string) => void;
  expiryDate: any;
  selectedPriceListItem: PriceListItemForPayload[];
  currentStep: number;
}

const instructionsOptions = [
  {
    value: 0,
    label: 'Logistic charges may apply',
  },
  {
    value: 1,
    label: 'The Payment has to be made after 3 days of the delivery',
  },
  {
    value: 2,
    label: 'Cash On Delivery',
  },
  {
    value: 3,
    label: 'Labour charges to paid by the customer',
  },
  {
    value: 4,
    label:
      'Products are frazzle, seasonal products, store in clod storage immediately after delivery, Priceable',
  },
  {
    value: 5,
    label: 'Custom Instruction',
  },
];

export const SendPriceListConfigurationBody = (
  props: SendPriceListConfigurationBodyProps
) => {
  const {
    isGlobal,
    setIsGlobal,
    notes,
    setNotes,
    expiryDate,
    selectedPriceListItem,
    currentStep,
  } = props;
  const { theme } = React.useContext(ThemeContext);
  const [instructionsValue, setInstructionsValue] = React.useState<string>();

  const [enableExpirtyDate, setEnableExpiryDate] = React.useState(false);

  const channel = useAppSelector(getCurrentChannel);

  const onDropDownChange = (e: SelectChangeEvent<string>) => {
    setNotes(
      //@ts-ignore
      e.target.value === 'Custom Instruction'
        ? ''
        : instructionsOptions.find((item) => item.value === +e.target.value)
            ?.label
    );
    setInstructionsValue(e.target.value);
  };

  const renderLeft = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '50%',
          flex: 1,
        }}
      >
        <div
          style={{
            ...theme.fontConfig.semiBold,
            color: '#1D1D22',
            marginBottom: 16,
            fontSize: 16,
          }}
        >
          Configuration
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-start',
              marginBottom: 24,
            }}
          >
            {' '}
            <div
              style={{ marginTop: 5, cursor: 'pointer' }}
              onClick={() => setIsGlobal(!isGlobal)}
            >
              <img
                alt="check-box"
                src={
                  isGlobal
                    ? SHARED_SVGS.CheckBoxZonoBlue
                    : SHARED_SVGS.CheckBoxDefault
                }
              ></img>
            </div>{' '}
            <span
              style={{
                ...theme.fontConfig.regular,
                color: '#1D1D22',
                marginLeft: 12,
                fontSize: 14,
              }}
            >
              Currently, prices are
              <strong> exclusive to {channel?.channelName} </strong>. Please
              check the box if you want to update them for all customers.
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-start',
              marginBottom: 24,
            }}
          >
            {' '}
            <div
              style={{ marginTop: 5, cursor: 'pointer' }}
              onClick={() => {
                if (enableExpirtyDate) {
                  props?.onChangeDate(null);
                }
                setEnableExpiryDate(!enableExpirtyDate);
              }}
            >
              <img
                alt="check-box"
                src={
                  enableExpirtyDate
                    ? SHARED_SVGS.CheckBoxZonoBlue
                    : SHARED_SVGS.CheckBoxDefault
                }
              ></img>
            </div>{' '}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  ...theme.fontConfig.regular,
                  color: '#1D1D22',
                  marginLeft: 12,
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-start',
                  fontSize: 14,
                }}
              >
                Select this if you want to set an expiry date for the exclusive
                prices.
              </div>
              {enableExpirtyDate && (
                <div style={{ width: 200, marginTop: 12 }}>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      // value={
                      //   formDetails[drawerInput?.name]
                      //     ? dayjs(formDetails[drawerInput?.name], 'DD/MM/YYYY')
                      //     : null
                      // }
                      format="DD/MM/YYYY"
                      onChange={(e: any) => {
                        props?.onChangeDate(e);
                      }}
                      sx={{
                        marginLeft: '5px',
                        marginRight: '5px',
                        fontSize: '13px',
                        flex: 1,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        '& .MuiFormLabel-root': {
                          fontSize: 13,
                        },
                        '& .MuiOutlinedInput-root': {
                          fontSize: 13,
                          borderRadius: '10px', // Set your desired border radius here
                        },
                      }}
                      slotProps={{
                        textField: {
                          required: false,
                        },
                      }}
                    />
                  </LocalizationProvider>
                </div>
              )}
            </div>
          </div>
          <div
            style={{
              ...theme.fontConfig.semiBold,
              color: '#1D1D22',
              marginBottom: 8,
              fontSize: 16,
            }}
          >
            Instructions
          </div>
          <div
            style={{
              ...theme.fontConfig.regular,
              color: '#676769',
              marginBottom: 8,
              fontSize: 12,
            }}
          >
            Choose type and we will provide you the sample instrutions.
          </div>
          <Select
            value={instructionsValue}
            placeholder="Select"
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
            }}
            sx={{
              height: '40px',
              '& .MuiOutlinedInput-notchedOutline': {
                border: '1px solid #626F86',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                border: '1px solid #626F86',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                border: '1px solid #626F86',
              },
            }}
            displayEmpty
            renderValue={(value: any) => {
              if (!value && value !== 0) return 'Select';
              return instructionsOptions.find((item) => item.value === value)
                ?.label;
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  maxWidth: '300px',
                  wordWrap: 'break-word',
                },
              },
            }}
            onChange={(e) => {
              onDropDownChange(e);
            }}
          >
            {instructionsOptions.map((item) => (
              <MenuItem
                value={item.value}
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: 14,
                  color: '#414854',
                }}
                sx={{ whiteSpace: 'normal', wordWrap: 'break-word' }}
              >
                {item.label}
              </MenuItem>
            ))}
          </Select>
          <span
            style={{
              ...theme.fontConfig.regular,
              color: '#676769',
              marginBottom: '8px',
              fontSize: '12px',
            }}
          >
            You can modify or add additional information to this message
          </span>{' '}
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{
              ...{
                height: '100px',
                border: '1px solid #29346280',
                borderRadius: '4px',
                resize: 'none',
                textAlign: 'left',
                padding: '12px',
                justifyContent: 'center',
                cursor: 'text',
                display: 'flex',
                backgroundColor: 'white',

                flexDirection: 'column',
                ...theme.fontConfig.regular,
              },
            }}
          />
        </div>
      </div>
    );
  };
  const renderRight = () => {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          padding: '32px 0px 32px 0px',
          flex: 1,
        }}
        className="content-right-container"
      >
        <ChatMobileLayout>
          <TemplatePreviewBubble
            selectedPriceListItem={selectedPriceListItem}
            expiryDate={expiryDate}
            notes={notes}
          />
        </ChatMobileLayout>
      </div>
    );
  };

  return (
    <div className="list-container" style={{ marginRight: '-24px' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        {renderLeft()}
        {renderRight()}
      </div>
    </div>
  );
};
