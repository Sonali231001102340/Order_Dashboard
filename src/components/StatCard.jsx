import { Paper, Typography } from '@mui/material';
import useCountUp from '../hooks/useCountUp';

export default function StatCard({ label, value, format, hint, color, delay }) {
  const shown = useCountUp(value);
  return (
    <Paper className="card stat rise" style={{ '--accent': color, animationDelay: `${delay}ms` }}>
      <Typography className="stat-label">{label}</Typography>
      <Typography className="stat-value">{format(shown)}</Typography>
      <Typography variant="body2" color="text.secondary">{hint}</Typography>
    </Paper>
  );
}
