import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText, ZoInputTextArea, ZoSelect } from '@zonofi/zo-components';
import React from 'react';

export const CustomFieldsTabForm: React.FC = () => {
  return (
    <div className="custom-fields-tab-form primary-font-regular">
      <div className="custom-fields-tab-form-warning">
        <img
          src={SHARED_SVGS.InfoIconBlack}
          alt=""
          className="custom-fields-tab-form-warning-icon"
        />
        <span className="custom-fields-tab-form-warning-text">
          To edit custom fields{' '}
          <span onClick={() => {}} className="text-btn">
            click here
          </span>
        </span>
      </div>
      <div className="custom-fields-tab-form-body">
        <ZoInputText
          name=""
          onBlur={() => {}}
          title="First Field"
          placeholder="Enter"
        />
        <ZoInputTextArea
          title="Label Name"
          value={''}
          maxRows={4}
          onChange={() => {}}
          inputTextAreaStyle={{
            height: 'auto',
            minHeight: '60px',
            overflow: 'scroll',
          }}
        />
        <div className="custom-fields-tab-form-body-checkbox-section">
          <span className="section-header">Label Name</span>
          <div className="section-body">
            <div className="section-body-item">
              <img
                src={SHARED_SVGS.DefaultCheckboxNew}
                alt=""
                className="section-body-item-checkbox"
                onClick={() => {}}
              />
              <span className="section-body-item-text">Option 1</span>
            </div>
            <div className="section-body-item">
              <img
                src={SHARED_SVGS.DefaultCheckboxNew}
                alt=""
                className="section-body-item-checkbox"
                onClick={() => {}}
              />
              <span className="section-body-item-text">Option 1</span>
            </div>
            <div className="section-body-item">
              <img
                src={SHARED_SVGS.DefaultCheckboxNew}
                alt=""
                className="section-body-item-checkbox"
                onClick={() => {}}
              />
              <span className="section-body-item-text">Option 1</span>
            </div>
          </div>
        </div>
        <ZoSelect
          options={[]}
          value={''}
          onSelectValue={() => {}}
          placeholder={''}
          title="Label Name"
        />
        <ZoInputText
          name=""
          onBlur={() => {}}
          helperText="Help Text"
          showIcon={true}
          title="Label Name"
        />
        <div className="custom-fields-tab-form-body-time-section">
          <span className="section-header">Label Name</span>
          <div className="section-body">
            <ZoSelect
              options={[]}
              value={''}
              onSelectValue={() => {}}
              placeholder={'HH'}
            />
            <ZoSelect
              options={[]}
              value={''}
              onSelectValue={() => {}}
              placeholder={'MM'}
            />
            <ZoSelect
              options={[]}
              value={''}
              onSelectValue={() => {}}
              placeholder={'AM'}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
