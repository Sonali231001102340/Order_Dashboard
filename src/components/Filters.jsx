import { Alert, Box, Button, MenuItem, Paper, TextField } from '@mui/material';
import { CATEGORIES, STATUSES } from '../data/seed';
import { daysAgo, toKey } from '../utils/date';

export const presetRange = (days) =>
  days ? { from: toKey(daysAgo(days - 1)), to: toKey(new Date()) } : { from: '', to: '' };

export default function Filters({ filters, setFilters }) {
  const set = (changes) => setFilters((f) => ({ ...f, ...changes }));
  const field = (name) => ({
    value: filters[name],
    // Editing a date switches to a custom range
    onChange: (e) =>
      set(name === 'from' || name === 'to'
        ? { range: 'custom', from: filters.from, to: filters.to, [name]: e.target.value }
        : { [name]: e.target.value }),
    size: 'small',
  });
  const invalid = filters.from && filters.to && filters.from > filters.to;

  return (
    <Paper className="card rise">
      <Box className="filters">
        <TextField label="From" type="date" slotProps={{ inputLabel: { shrink: true } }} {...field('from')} />
        <TextField label="To" type="date" slotProps={{ inputLabel: { shrink: true } }} {...field('to')} />
        <TextField select label="Category" {...field('category')}>
          {['All', ...CATEGORIES].map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
        <TextField select label="Status" {...field('status')}>
          {['All', ...STATUSES].map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      </Box>
      <Box className="presets">
        {[[7, 'Last 7 days'], [30, 'Last 30 days'], [90, 'Last 90 days'], [0, 'All time']].map(([days, text]) => {
          const active = filters.range === String(days);
          return (
            <Button key={text} size="small" variant={active ? 'contained' : 'outlined'} onClick={() => set({ range: String(days) })}>
              {text}
            </Button>
          );
        })}
        <Button size="small" onClick={() => set({ range: '90', category: 'All', status: 'All' })}>
          Reset filters
        </Button>
      </Box>
      {invalid && <Alert severity="warning" sx={{ mt: 1.5 }}>"From" date is after "To" date.</Alert>}
    </Paper>
  );
}
