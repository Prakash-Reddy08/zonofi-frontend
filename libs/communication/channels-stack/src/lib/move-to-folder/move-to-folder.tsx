import * as React from 'react';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { Emoji } from 'emoji-picker-react';
import { ThemeContext } from '@zonofi/shared';

export interface IMoveToFolderProps {
  selectedFolder: string;
  setSelectedFolder: any;
  folderListData: Array<any>;
}

export const MoveToFolder = (props: IMoveToFolderProps) => {
  const { selectedFolder, setSelectedFolder, folderListData } = props;

  const StreamInput = (): JSX.Element => {
    return (
      <Select
        labelId="demo-simple-select-helper-label"
        id="demo-simple-select-helper"
        value={selectedFolder}
        label="Move To Folder"
        onChange={(e) => setSelectedFolder(e.target.value)}
      >
        <MenuItem value="">
          <em>None</em>
        </MenuItem>
        {props.folderListData.map((item) => (
          <MenuItem value={item.id}>{item.name}</MenuItem>
        ))}
      </Select>
    );
  };
  const { theme } = React.useContext(ThemeContext);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        marginTop: 32,
      }}
    >
      <div style={{ marginBottom: 8 }}>
        <FormControl style={{ width: '100%' }} required>
          <InputLabel
            style={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: 'black',
            }}
          >
            Move To Folder
          </InputLabel>
          {StreamInput()}
        </FormControl>
      </div>
    </div>
  );
};
