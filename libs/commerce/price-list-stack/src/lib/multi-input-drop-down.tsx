import React, { useContext } from 'react';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Icon from 'react-native-easy-icon';
import { Chip } from '@mui/material';
import { Avatar, ThemeContext } from '@zonofi/shared';

interface MultiInputDropDwonProps {
  /**
   * Provide options which is shwon in the drop donw list.
   */
  options?: [] | undefined;
  /**
   * Provide the tite of the drop down list.
   */
  title?: string;
  /**
   * Placeholder text for the drop down
   */
  placeholder: string;
  /**
   * Provide this value for the required drop down (default: false)
   */
  required?: boolean;
}

const uncheckedIcon = (
  <Icon type={'font-awesome'} name={'square-o'} size={16} />
);
const checkedIcon = (
  <Icon type={'antdesign'} name={'checksquare'} size={16} color="#2C9AD9" />
);
const closeIcon = (
  <Icon
    type={'evilicon'}
    name={'close'}
    size={16}
    color="#626F86"
    style={{ cursor: 'pointer' }}
  />
);

export default function MultiInputDropDwon(props: MultiInputDropDwonProps) {
  const { title, options, placeholder, required } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#091E42',
        }}
      >
        {title}
      </span>
      <Autocomplete
        multiple
        id="checkboxes-tags-demo"
        options={options || top100Films}
        disableCloseOnSelect
        limitTags={4}
        style={{ width: '100%' }}
        clearIcon={null}
        getOptionLabel={(option) => option.title}
        renderOption={(props, option, { selected }) => (
          <li {...props}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                gap: '12px',
                alignItems: 'center',
              }}
            >
              <Checkbox
                icon={uncheckedIcon}
                checkedIcon={checkedIcon}
                checked={selected}
              />
              <Avatar cfa={true} title={option.title} size={16} />
              {option.title}
            </div>
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            required={required}
            placeholder={placeholder}
            InputProps={{
              ...params.InputProps,
              endAdornment: null,
              sx: {
                minHeight: '88px',
                alignItems: 'flex-start',
                border: '1px solid #B3B9C4',
                borderRadius: '6px',
              },
            }}
            inputProps={{
              ...params.inputProps,
              sx: {
                '&::placeholder': {
                  color: '#BFC0C2',
                  opacity: 1,
                  fontSize: '14px',
                },
              },
              style: { padding: 0 },
            }}
          />
        )}
        renderTags={(value, getTagProps) =>
          value.map((option, index) => (
            <Chip
              avatar={<Avatar cfa={true} title={option.title} size={16} />}
              label={option.title}
              deleteIcon={closeIcon}
              {...getTagProps({ index })}
              style={{
                border: '0.5px solid #CFD3D8',
                backgroundColor: '#FFFFFF',
                borderRadius: '4px',
                padding: '0px 8px',
              }}
            />
          ))
        }
      />
    </div>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'Select All' },
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  { title: 'The Dark Knight', year: 2008 },
  { title: '12 Angry Men', year: 1957 },
  { title: "Schindler's List", year: 1993 },
  { title: 'Pulp Fiction', year: 1994 },
  {
    title: 'The Lord of the Rings: The Return of the King',
    year: 2003,
  },
  { title: 'The Good, the Bad and the Ugly', year: 1966 },
  { title: 'Fight Club', year: 1999 },
  {
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    year: 2001,
  },
  {
    title: 'Star Wars: Episode V - The Empire Strikes Back',
    year: 1980,
  },
  { title: 'Forrest Gump', year: 1994 },
  { title: 'Inception', year: 2010 },
  {
    title: 'The Lord of the Rings: The Two Towers',
    year: 2002,
  },
  { title: "One Flew Over the Cuckoo's Nest", year: 1975 },
  { title: 'Goodfellas', year: 1990 },
  { title: 'The Matrix', year: 1999 },
  { title: 'Seven Samurai', year: 1954 },
  {
    title: 'Star Wars: Episode IV - A New Hope',
    year: 1977,
  },
  { title: 'City of God', year: 2002 },
  { title: 'Se7en', year: 1995 },
  { title: 'The Silence of the Lambs', year: 1991 },
  { title: "It's a Wonderful Life", year: 1946 },
  { title: 'Life Is Beautiful', year: 1997 },
  { title: 'The Usual Suspects', year: 1995 },
  { title: 'Léon: The Professional', year: 1994 },
  { title: 'Spirited Away', year: 2001 },
  { title: 'Saving Private Ryan', year: 1998 },
  { title: 'Once Upon a Time in the West', year: 1968 },
  { title: 'American History X', year: 1998 },
  { title: 'Interstellar', year: 2014 },
];
