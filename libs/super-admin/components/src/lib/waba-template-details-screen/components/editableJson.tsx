import React, { useEffect, useState } from 'react';
import { JsonEditor } from 'json-edit-react';
import { OnChangeFunction } from 'json-edit-react';
import { Button } from '@mui/material';

interface JsonEditorComponentProps {
  setUpdateJson: any;
  updateJson: any;
  disableEdit: boolean;
  onSave?: () => void;
}

const JsonEditorComponent: React.FC<JsonEditorComponentProps> = ({
  setUpdateJson,
  updateJson,
  disableEdit = false,
  onSave,
}) => {
  const onChange: OnChangeFunction = ({ currentValue, newValue, name }) => {
    if (name === 'name' || name === 'id') {
      return currentValue;
    }
    return newValue;
  };

  return (
    <>
      <JsonEditor
        data={updateJson}
        setData={setUpdateJson}
        restrictEdit={disableEdit}
        restrictTypeSelection={disableEdit}
        restrictDelete={disableEdit}
        restrictAdd={disableEdit}
        restrictDrag={disableEdit}
        viewOnly={disableEdit}
        onChange={onChange}
        className={'json-editor-component'}
        collapse={false}
      />
      {!disableEdit && (
        <Button variant="contained" onClick={onSave} sx={{ mt: 2 }}>
          Save Changes
        </Button>
      )}
    </>
  );
};

export default JsonEditorComponent;

// import React, { useState } from "react";
// import ReactJson from "react-json-view";

// const EditableJson = () => {
//     const [jsonData, setJsonData] = useState({
//         template: {
//             "name": "Waba Template Details",
//             "description": "Template for configuring WhatsApp Business API messages",
//             "fields": {
//                 "textField": {
//                     "label": "Template Name",
//                     "placeholder": "order_received_new",
//                     "type": "text",
//                     "variant": "outlined",
//                     "required": true,
//                     "maxLength": 50
//                 },
//                 "dropDown": {
//                     "label": "Category",
//                     "options": [
//                         "Marketing",
//                         "Transactional",
//                         "Service",
//                         "Others"
//                     ],
//                     "default": "Transactional"
//                 },
//                 "checkBox": {
//                     "label": "Enable Template",
//                     "checked": true
//                 },
//                 "radioGroup": {
//                     "label": "Message Type",
//                     "options": [
//                         {
//                             "label": "Standard",
//                             "value": "standard"
//                         },
//                         {
//                             "label": "Interactive",
//                             "value": "interactive"
//                         }
//                     ],
//                     "default": "standard"
//                 },
//                 "textArea": {
//                     "label": "Template Message",
//                     "placeholder": "Enter your template message here...",
//                     "rows": 5,
//                     "maxLength": 500
//                 }
//             },
//             "actions": {
//                 "reset": {
//                     "label": "Reset Changes",
//                     "icon": "https://s3-alpha-sig.figma.com/img/c83e/d781/8bf471b5422d8d0c2ec6c126acf30d98",
//                     "tooltip": "Revert all changes to the last saved state",
//                     "confirm": true
//                 },
//                 "publish": {
//                     "label": "Publish Template",
//                     "icon": "https://s3-alpha-sig.figma.com/img/c83e/d781/8bf471b5422d8d0c2ec6c126acf30d98",
//                     "tooltip": "Make this template live",
//                     "confirm": true
//                 },
//                 "preview": {
//                     "label": "Preview Message",
//                     "icon": "https://s3-alpha-sig.figma.com/img/c83e/d781/preview-icon.png",
//                     "tooltip": "See how this template will look"
//                 }
//             },
//             "metadata": {
//                 "createdBy": "admin",
//                 "createdAt": "2024-02-10T12:00:00Z",
//                 "updatedBy": "editor",
//                 "updatedAt": "2024-02-10T15:30:00Z"
//             },
//             "advancedSettings": {
//                 "language": "English",
//                 "localization": [
//                     {
//                         "language": "es",
//                         "placeholder": "orden_recibida_nueva"
//                     },
//                     {
//                         "language": "fr",
//                         "placeholder": "commande_reçue_nouvelle"
//                     }
//                 ],
//                 "variables": [
//                     {
//                         "name": "{{customer_name}}",
//                         "description": "Customer's full name",
//                         "type": "string"
//                     },
//                     {
//                         "name": "{{order_id}}",
//                         "description": "Unique order identifier",
//                         "type": "number"
//                     }
//                 ]
//             },
//             "permissions": {
//                 "canEdit": true,
//                 "canPublish": true,
//                 "canDelete": false
//             }
//         }

//     });

//     // Function to handle edits, add, and delete
//     const handleUpdate = (update) => {
//         setJsonData(update.updated_src); // Update JSON state
//     };

//     return (
//         <div style={{ padding: "12px 16px 16px", overflow:'auto', height:'66vh' }}>
//             {/* <h3 style={{padding:0, margin:0}}>Editable JSON</h3> */}
//             <ReactJson
//                 src={jsonData}
//                 theme="monokai" // Dark mode (use "rjv-default" for light)
//                 enableClipboard={true} // Allow copy
//                 onEdit={handleUpdate} // Handle edit
//                 onAdd={handleUpdate} // Handle add
//                 onDelete={handleUpdate} // Handle delete
//                 displayDataTypes={false} // Hide data types
//                 collapseStringsAfterLength={30} // Truncate long strings
//                 style={{ fontSize: "14px", backgroundColor: "#282c34", padding: "10px", borderRadius: "8px" }}
//             />
//         </div>
//     );
// };

// export default EditableJson;
