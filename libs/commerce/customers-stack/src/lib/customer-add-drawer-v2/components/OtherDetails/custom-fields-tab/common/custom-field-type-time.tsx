import React, { useEffect, useState } from 'react';
import { AttributeOptionValue } from '../../../../types';
import { TimeFormatEnum } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { ZoSelect } from '@zonofi/zo-components';

interface CustomFieldTypeTimeProps {
  id: string;
  isRequired: boolean;
  value: string;
  displayName: string;
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[]
  ) => void;
  timeFormat: TimeFormatEnum | undefined;
}

export const CustomFieldTypeTime: React.FC<CustomFieldTypeTimeProps> = ({
  id,
  isRequired,
  value,
  displayName,
  updateCustomFieldValue,
  timeFormat,
}) => {
  const [timeObject, setTimeObject] = useState<{
    hr: string;
    min: string;
    meridian?: 'AM' | 'PM';
  }>({
    hr: '',
    min: '',
  });
  const convertedTime = () => {
    const { hr, min, meridian } = timeObject;
    if (!hr || !min || !meridian) {
      return '';
    }

    const hour = parseInt(hr, 10);
    const minute = parseInt(min, 10);

    if (
      isNaN(hour) ||
      isNaN(minute) ||
      hour < 1 ||
      hour > 12 ||
      minute < 0 ||
      minute > 59
    ) {
      return '';
    }

    const timeString = `${hour}:${
      minute < 10 ? '0' + minute : minute
    } ${meridian}`;

    if (!timeFormat) {
      return '';
    }

    const parsedTime = moment(timeString, timeFormat);

    if (!parsedTime.isValid()) {
      return '';
    }

    return parsedTime.format(timeFormat);
  };

  useEffect(() => {
    updateCustomFieldValue(id, convertedTime());
  }, [timeObject]);
  return (
    <div className="custom-field-type-time">
      <span className="custom-field-type-time-header primary-font-regular">
        {displayName}
      </span>
      <div className="custom-field-type-time-body">
        <ZoSelect
          options={Array.from({ length: 12 }, (_, i) => {
            const value = i + 1;
            return { label: value.toString(), value: value.toString() };
          })}
          value={undefined}
          onSelectValue={(val) => {
            setTimeObject((prev) => ({
              ...prev,
              hr: val,
            }));
          }}
          placeholder={'HH'}
        />
        <ZoSelect
          options={Array.from({ length: 59 }, (_, i) => {
            const value = i;
            return { label: value.toString(), value: value.toString() };
          })}
          value={timeObject.min}
          onSelectValue={(val) => {
            setTimeObject((prev) => ({
              ...prev,
              min: val,
            }));
          }}
          placeholder={'MM'}
        />
        <ZoSelect
          options={[
            { label: 'AM', value: 'AM' },
            { label: 'PM', value: 'PM' },
          ]}
          value={timeObject.meridian}
          onSelectValue={(val) => {
            setTimeObject((prev) => ({
              ...prev,
              meridian: val,
            }));
          }}
          placeholder={'AM'}
        />
      </div>
    </div>
  );
};
