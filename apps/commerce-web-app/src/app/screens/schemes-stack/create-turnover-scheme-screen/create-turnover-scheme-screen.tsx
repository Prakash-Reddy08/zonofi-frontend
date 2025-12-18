import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Hoverable, SHARED_SVGS } from '@zonofi/shared';
import {
  DualButton,
  GetString,
  ZoDatePicker,
  ZoInputText,
} from '@zonofi/zo-components';
import { SchemeRulesSection } from './components/scheme-rules-section';
import { SchemeSlabsSection } from './components/scheme-slabs-section';
import { SchemeAttachmentsSection } from './components/scheme-attachments-section';
import './create-turnover-scheme-screen.scss';
import dayjs from 'dayjs';

export const CreateTurnoverSchemeScreen: React.FC = () => {
  const navigate = useNavigate();
  const [schemeData, setSchemeData] = useState({
    schemeName: '',
    schemeCode: '',
    description: '',
    fromDate: '',
    toDate: '',
  });

  const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
    return (
      <img
        alt="icon"
        src={src}
        width={size || '20px'}
        height={size || '20px'}
        style={{ marginLeft: marginLeft || '8px', cursor: 'pointer' }}
      />
    );
  };

  const handleClose = () => {
    navigate(-1);
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const handleSave = () => {
    // TODO: Implement save logic
  };

  const handleChange = (key: string, value: string) => {
    setSchemeData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="create-turnover-scheme-screen">
      {/* Header */}
      <div className="create-turnover-scheme-header">
        <div className="create-turnover-scheme-header-left">
          <Hoverable>
            {(isHovered) => (
              <div
                className="create-turnover-scheme-header-back-btn"
                style={{
                  backgroundColor: isHovered ? '#ebf6fd' : 'transparent',
                }}
                onClick={handleClose}
              >
                <img
                  src={SHARED_SVGS.LeftArrowIcon}
                  alt="back"
                  style={{ width: 20, height: 20 }}
                />
              </div>
            )}
          </Hoverable>
          <GetString
            text="Create Scheme"
            fontSize="16px"
            fontStyle="semibold"
          />
        </div>
        <div className="create-turnover-scheme-header-right">
          <DualButton
            secondary={{
              text: 'Save',
              onClick: handleSave,
              styles: { padding: '12px 32px', width: 194 },
              font: 'semibold',
              borderRadius: '4px',
            }}
            primary={{
              text: 'Cancel',
              onClick: handleCancel,
              styles: { padding: '12px 16px', width: 194 },
              font: 'semibold',
              borderRadius: '4px',
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="create-turnover-scheme-content">
        {/* Scheme Details Card */}
        <div className="scheme-details-card">
          <div className="scheme-details-card-header">
            <GetString
              text="Scheme Details"
              fontSize="16px"
              fontStyle="semibold"
            />
            <GetString
              text="Enter your scheme details"
              fontSize="14px"
              fontColor="#8C8C8C"
            />
          </div>
          <div className="scheme-details-card-form">
            {/* Row 1: Scheme Name & Scheme Code */}
            <div className="scheme-details-card-row">
              <div className="form-field">
                <ZoInputText
                  name="Scheme Name"
                  title="Scheme Name"
                  value={schemeData.schemeName}
                  inputFieldProps={{
                    name: 'Scheme Name',
                    value: schemeData.schemeName,
                    onChange: (e) => handleChange('schemeName', e.target.value),
                    type: 'text',
                  }}
                  placeholder="Enter"
                  required={true}
                  onFocus={() => {}}
                  onBlur={() => {}}
                />
              </div>
              <div className="form-field">
                <ZoInputText
                  name="Scheme Code"
                  title="Scheme Code"
                  value={schemeData.schemeCode}
                  inputFieldProps={{
                    name: 'Scheme Code',
                    value: schemeData.schemeCode,
                    onChange: (e) => handleChange('schemeCode', e.target.value),
                    type: 'text',
                  }}
                  placeholder="Enter"
                  required={true}
                  onFocus={() => {}}
                  onBlur={() => {}}
                />
              </div>
            </div>

            {/* Row 2: Description */}
            <div className="scheme-details-card-row">
              <div className="form-field form-field-full-width">
                <div className="description-field">
                  <label className="description-label">Description</label>
                  <textarea
                    className="description-textarea"
                    value={schemeData.description}
                    onChange={(e) =>
                      handleChange('description', e.target.value)
                    }
                    placeholder="Enter"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Row 3: Scheme Validity */}
            <div className="scheme-details-card-validity">
              <div className="validity-label">
                <span>Scheme Validity</span>
                <span className="required-asterisk">*</span>
              </div>
              <div className="scheme-details-card-row">
                <div className="form-field">
                  <ZoDatePicker
                    label={'From date'}
                    disablePast
                    error={false}
                    onChange={(val) => {
                      handleChange('fromDate', val);
                    }}
                    isRequired={true}
                    value={schemeData.fromDate ?? ''}
                    placeholder="DD/MM/YYYY"
                    endAdornment={getImageIcon(
                      SHARED_SVGS.CalendarIcon,
                      '0px',
                      '15px'
                    )}
                    height={38}
                    inputFieldProps={{ padding: '8px 10px' }}
                    dateFeildStyleProps={{ padding: '8px 10px' }}
                  />
                </div>
                <div className="form-field">
                  <ZoDatePicker
                    label={'To date'}
                    disablePast
                    error={false}
                    onChange={(val) => {
                      handleChange('toDate', val);
                    }}
                    minDate={
                      schemeData.fromDate
                        ? dayjs(schemeData.fromDate)
                        : undefined
                    }
                    height={38}
                    isRequired={true}
                    value={schemeData.toDate ?? ''}
                    placeholder="DD/MM/YYYY"
                    endAdornment={getImageIcon(
                      SHARED_SVGS.CalendarIcon,
                      '0px',
                      '15px'
                    )}
                    inputFieldProps={{ padding: '8px 10px' }}
                    dateFeildStyleProps={{ padding: '8px 10px' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scheme Rules Card */}
        <SchemeRulesSection />

        {/* Scheme Slabs Card */}
        <SchemeSlabsSection />

        {/* Scheme Attachments Card */}
        <SchemeAttachmentsSection />
      </div>
    </div>
  );
};

export default CreateTurnoverSchemeScreen;
