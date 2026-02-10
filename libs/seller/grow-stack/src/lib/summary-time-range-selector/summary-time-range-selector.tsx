import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { SelectChangeEvent } from '@mui/material/Select';
import InputAdornment from '@mui/material/InputAdornment';
import {
  dispatch,
  getThreadSummaryTimeRange,
  ThreadSummaryTimeRange,
  updateThreadSummaryTimeRangeSelection,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

const OPTIONS: { label: string; value: ThreadSummaryTimeRange }[] = [
  { label: 'Last 24 Hours', value: 'LAST_24_HOURS' },
  { label: 'Last 3 Days', value: 'LAST_3_DAYS' },
  { label: 'Last 7 Days', value: 'LAST_7_DAYS' },
  { label: 'Last 15 Days', value: 'LAST_15_DAYS' },
  { label: 'Last 30 Days', value: 'LAST_30_DAYS' },
  { label: 'Last 60 Days', value: 'LAST_60_DAYS' },
];

export const SummaryTimeRangeSelector = () => {
  const summaryTimeRange = useAppSelector(getThreadSummaryTimeRange);

  const handleChange = (event: SelectChangeEvent) => {
    dispatch(
      updateThreadSummaryTimeRangeSelection(
        (event.target.value as ThreadSummaryTimeRange) ?? 'LAST_24_HOURS'
      )
    );
  };

  return (
    <FormControl size="small" sx={{ width: 200 }}>
      <Select
        value={summaryTimeRange}
        onChange={handleChange}
        IconComponent={() => null}
        startAdornment={
          <InputAdornment position="start" sx={{ pointerEvents: 'none' }}>
            <SHARED_SVGS.CalendarIconComponent
              width={14}
              height={14}
              style={{ padding: '4px', borderRadius: '2px' }}
            />
          </InputAdornment>
        }
        endAdornment={
          <InputAdornment position="end" sx={{ pointerEvents: 'none' }}>
            <SHARED_SVGS.DownArrowComp
              width={14}
              height={14}
              style={{ padding: '4px', borderRadius: '2px' }}
            />
          </InputAdornment>
        }
        className="primary-font-regular"
        sx={{
          height: 36,
          borderRadius: '999px',
          backgroundColor: '#fff',
          paddingRight: 1,

          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#E5E7EB',
          },

          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#D1D5DB',
          },

          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#32a7e8',
            borderWidth: 1,
          },

          '& .MuiSelect-select': {
            paddingLeft: 0,
            paddingRight: '32px',
            fontSize: 14,
            fontWeight: 400,
          },
        }}
      >
        {OPTIONS.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
