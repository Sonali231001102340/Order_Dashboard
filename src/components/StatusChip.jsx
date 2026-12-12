import { Chip } from '@mui/material';
import { STATUS_COLORS } from '../data/seed';

export default function StatusChip({ status }) {
  const color = STATUS_COLORS[status];
  return (
    <Chip
      size="small"
      label={<><i className={`dot ${status === 'Processing' ? 'pulse' : ''}`} style={{ background: color }} />{status}</>}
      sx={{ bgcolor: `${color}22`, fontWeight: 700 }}
    />
  );
}
