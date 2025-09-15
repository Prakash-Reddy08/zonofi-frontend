import React from 'react';
import './order-note.scss';
import { useOrderNote } from './use-order-note';
import {
  JsonData,
  JsonEditor,
  NodeData,
  UpdateFunction,
} from 'json-edit-react';
import { ZoButton } from '@zonofi/zo-components';
import { convertSchemaToFields, SchemaFields } from '@zonofi/seller-rtk-store';
import { Mode } from '../types';
import { Z_SVGS } from '../../assets';
import { camelCase, startCase } from 'lodash';
import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';
import { Hoverable } from '@zonofi/shared';

interface OrderNoteCreateOrUpdateProps {
  mode?: Mode.JSON | Mode.UI;
  setMode?: React.Dispatch<React.SetStateAction<Mode>>;
}
export const OrderNoteCreateOrUpdate: React.FC<
  OrderNoteCreateOrUpdateProps
> = ({ mode = Mode.JSON, setMode = () => {} }) => {
  const {
    orderNoteFromEditor,
    setOrderNoteFromEditor,
    updateOrderNote,
    schemaUpdateStatus,
    updateOrderNoteRes,
  } = useOrderNote();

  const handleUIDeleteKey = (customKey: string) => {
    const orderNoteProperties = { ...orderNoteFromEditor?.properties };
    const required = [...(orderNoteFromEditor?.required || [])]?.filter(
      (key) => key !== customKey
    );
    delete orderNoteProperties[customKey];
    setOrderNoteFromEditor({
      ...orderNoteFromEditor,
      required: required,
      properties: orderNoteProperties,
    });
  };

  const handleJsonDeleteKey = (args: NodeData) => {
    console.log('args: ', args);
    if (
      (args.key === 'type' && args.level === 1) ||
      (args.key === 'required' && args.level === 1) ||
      (args.key === 'properties' && args.level === 1)
    )
      return true;
    return false;
  };

  const handleAddJsonKey = (props: Parameters<UpdateFunction>[0]) => {
    const { currentData, currentValue, name, newData, newValue } = props;
    console.log(
      'name : ',
      name,
      ' currentData, value',
      { currentData, currentValue },
      ' newData, value',
      { newData, newValue }
    );
  };

  const canDeleteKeyFromUI = (customKey: string) => {
    const requiredKeys = orderNoteFromEditor?.required;
    if (requiredKeys && requiredKeys?.includes(customKey)) {
      return false;
    }
    return true;
  };

  const renderOrderNoteUI = () => {
    const orderNotesFlattendedFields = convertSchemaToFields(
      orderNoteFromEditor
    ) as SchemaFields;
    console.log(
      'orderNotesFlattendedFields: ',
      orderNotesFlattendedFields,
      ' Order Note from editor : ',
      orderNoteFromEditor
    );
    return (
      <div className="order-note-schema-ui-editor">
        <table className="order-note-schema-ui-editor-table">
          <th className="order-note-schema-ui-editor-table-header primary-font-semibold">
            <td className="order-note-schema-ui-editor-table-header-data">
              <span className="order-note-schema-ui-editor-table-header-data-text">
                Display Name
              </span>
            </td>
            <td className="order-note-schema-ui-editor-table-header-data">
              <span className="order-note-schema-ui-editor-table-header-data-text">
                Type
              </span>
            </td>
            <td className="order-note-schema-ui-editor-table-header-data">
              <span className="order-note-schema-ui-editor-table-header-data-text">
                Actions
              </span>
            </td>
          </th>
          {Object.entries(orderNotesFlattendedFields)?.map(
            ([key, value], idx, arr) => {
              return (
                <Hoverable
                  style={
                    idx < arr.length - 1
                      ? { borderBottom: '1px solid #D9D9D9' }
                      : {}
                  }
                >
                  {(isParentRowHovered) => (
                    <tr
                      className={`order-note-schema-ui-editor-table-row ${
                        isParentRowHovered ? 'hovered' : ''
                      } primary-font-regular`}
                      key={key}
                    >
                      <td className="order-note-schema-ui-editor-table-row-data">
                        <span className="order-note-schema-ui-editor-table-row-data-key">
                          {startCase(camelCase(key))}
                        </span>
                      </td>
                      <td className="order-note-schema-ui-editor-table-row-data">
                        <span className="order-note-schema-ui-editor-table-row-data-type">
                          {value?.type}
                        </span>
                      </td>
                      <td className="order-note-schema-ui-editor-table-row-data">
                        <div className="order-note-schema-ui-editor-table-row-data-actions">
                          <Hoverable>
                            {(isHovered) => (
                              <div
                                className="order-note-schema-ui-editor-table-row-data-actions-icons"
                                style={{
                                  background: isHovered
                                    ? '#EBF6FD'
                                    : 'transparent',
                                }}
                                onClick={() => setMode(Mode.JSON)}
                              >
                                <Z_SVGS.EditIconBlack
                                  width={16}
                                  height={16}
                                  color={`${isHovered ? '#32A7E8' : '#000000'}`}
                                />
                              </div>
                            )}
                          </Hoverable>
                          <Hoverable>
                            {(isHovered) => (
                              <Z_SVGS.DeleteIconComponent
                                width={28}
                                height={28}
                                color="#DD360C"
                                onClick={() => handleUIDeleteKey(key)}
                                className="order-note-schema-ui-editor-table-row-data-actions-icons"
                                style={{
                                  background: isHovered
                                    ? '#fcebe7'
                                    : 'transparent',
                                }}
                              />
                            )}
                          </Hoverable>
                        </div>
                      </td>
                    </tr>
                  )}
                </Hoverable>
              );
            }
          )}
        </table>
      </div>
    );
  };

  const renderOrderNoteJson = (): JSX.Element => {
    return (
      <div className="order-note-schema-json-editor">
        <JsonEditor
          data={orderNoteFromEditor}
          setData={setOrderNoteFromEditor as (data: JsonData) => void}
          restrictEdit={false}
          restrictTypeSelection={false}
          restrictDelete={handleJsonDeleteKey}
          restrictAdd={false}
          onAdd={handleAddJsonKey}
          restrictDrag={true}
          viewOnly={false}
          className={'order-note-schema-json-editor-component'}
          collapse={false}
        />
        {schemaUpdateStatus &&
          (updateOrderNoteRes?.isSuccess ? (
            <span className="order-note-schema-json-editor-update-success primary-font-semibold">
              Schema updated successfully !
            </span>
          ) : updateOrderNoteRes?.isError ? (
            <span className="order-note-schema-json-editor-update-error primary-font-semibold">
              Status:{' '}
              {(updateOrderNoteRes?.error as FetchBaseQueryError)?.status} Error
              while updating schema !
            </span>
          ) : null)}
        <ZoButton
          label={'Save Schema'}
          onClick={updateOrderNote}
          isLoading={updateOrderNoteRes?.isLoading}
          className="order-note-schema-save primary-font-regular"
        />
      </div>
    );
  };

  return mode === Mode.UI ? renderOrderNoteUI() : renderOrderNoteJson();
};
