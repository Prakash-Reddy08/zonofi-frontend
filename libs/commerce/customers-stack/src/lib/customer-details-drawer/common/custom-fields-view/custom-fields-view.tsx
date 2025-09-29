import React, { useEffect, useState } from 'react';
import './custom-fields-view.scss';
import {
  AttributeOptionValue,
  CustomerAttribute,
} from '../../../customer-add-drawer-v2/types';
import { FieldTypeEnum } from '../../../customer-attributes-drawer/add-new-custom-fields-drawer/common';
import { EmptyViewNew, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import {
  getIsTourActive,
  getWorkspaceId,
  useAppSelector,
  useLazyFetchAllAttributesQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { Skeleton } from '@mui/material';
import { ZoButton } from '@zonofi/zo-components';

interface CustomFieldsViewProps {
  attributeValues: Record<string, string | string[]>;
  editCustomer: () => void;
}

export const CustomFieldsView: React.FC<CustomFieldsViewProps> = ({
  attributeValues,
  editCustomer,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const isTourActive = useAppSelector(getIsTourActive);
  const [customFields, setCustomFields] = useState<
    {
      displayName: string;
      fieldType: FieldTypeEnum;
      value: string | AttributeOptionValue[] | string[];
    }[]
  >([]);
  const [fetchCustomerAttributesReq, fetchCustomerAttributesRes] =
    useLazyFetchAllAttributesQuery();

  useEffect(() => {
    fetchCustomerAttributesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);

  useEffect(() => {
    if (
      fetchCustomerAttributesRes?.isSuccess &&
      fetchCustomerAttributesRes?.data
    ) {
      const filteredFields = fetchCustomerAttributesRes?.data.filter((field) =>
        Object.keys(attributeValues).includes(field.displayName || '')
      );

      const fields = filteredFields.map((item) => {
        const attribute = attributeValues[item?.displayName || ''];
        let value;

        switch (item?.dataType) {
          case FieldTypeEnum.TEXT:
          case FieldTypeEnum.NUMBER:
          case FieldTypeEnum.DATE:
          case FieldTypeEnum.PICKLIST:
          case FieldTypeEnum.TIME:
            value =
              typeof attribute === 'string' || typeof attribute === 'number'
                ? attribute
                : '';
            break;
          case FieldTypeEnum.LIST:
            value = Array.isArray(attribute) ? attribute : [];
            break;

          case FieldTypeEnum.MULTI_PICKLIST:
            value =
              item?.attributeOptions?.map((option) => ({
                optionId: option?.id || '',
                textOptionValue: option?.textOptionValue || '',
                isSelected: Array.isArray(attribute)
                  ? attribute.includes(option?.textOptionValue)
                  : false,
              })) || [];
            break;

          default:
            value = '';
            break;
        }

        return {
          displayName: item?.displayName,
          fieldType: item?.dataType as FieldTypeEnum,
          value: value,
        };
      });
      setCustomFields(fields);
    }
  }, [attributeValues, fetchCustomerAttributesRes]);

  return (
    <div className="custom-fields-view primary-font-regular">
      <div className="custom-fields-view-body">
        {fetchCustomerAttributesRes?.isLoading ||
        fetchCustomerAttributesRes?.isFetching ||
        fetchCustomerAttributesRes?.isUninitialized ||
        !fetchCustomerAttributesRes?.data ? (
          Array.from({ length: 6 }).map((_, index) => {
            return (
              <Skeleton
                sx={{ height: '20px', marginTop: '10px' }}
                animation="wave"
                key={index}
              />
            );
          })
        ) : isEmpty(customFields) ? (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoCustomFieldsImage}
            heading="No Custom Fields Added Yet"
            text=" Start by adding fields to capture additional customer details like
          zone, payment terms, or distributor type."
            button={
              <ZoButton
                onClick={editCustomer}
                disabled={isTourActive}
                label={'Add New'}
                startIcon={<img src={SHARED_SVGS.IconPlus} />}
                className="empty-state-btn"
              />
            }
          />
        ) : (
          customFields.map((item) => {
            if (item?.fieldType === FieldTypeEnum.MULTI_PICKLIST) {
              return (
                <div className="custom-fields-view-body-checkbox">
                  <span className="custom-fields-view-body-checkbox-heading">
                    {item?.displayName}
                  </span>
                  {(item?.value as AttributeOptionValue[]).map((option) => {
                    return (
                      <div className="custom-fields-view-body-checkbox-body">
                        <div className="checkbox-item">
                          <img
                            src={
                              option.isSelected
                                ? SHARED_SVGS.ChechBoxGreySVG
                                : SHARED_SVGS.CheckBoxDisable
                            }
                            alt=""
                            className="checkbox-item-icon"
                          />
                          <span className="checkbox-item-text">
                            {option.textOptionValue}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            } else if (item?.fieldType === FieldTypeEnum.LIST) {
              return (
                <div className="custom-fields-view-body-item">
                  <span className="custom-fields-view-body-item-name">
                    {item?.displayName}
                  </span>
                  <div className="custom-fields-view-body-item-details">
                    {(item?.value as string[])?.map((eachValue) => (
                      <span className="custom-fields-view-body-item-details-title primary-font-regular">
                        {eachValue}
                      </span>
                    ))}
                  </div>
                </div>
              );
            } else {
              return (
                <div className="custom-fields-view-body-item">
                  <span className="custom-fields-view-body-item-name">
                    {item?.displayName}
                  </span>
                  <span className="custom-fields-view-body-item-value">
                    {item?.value as string}
                  </span>
                </div>
              );
            }
          })
        )}
      </div>
    </div>
  );
};
