import { useState } from 'react';
import { Box, Paper, ToggleButton, ToggleButtonGroup, Typography, useTheme } from '@mui/material';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { money } from '../utils/analytics';

export default function TrendChart({ data }) {
  const theme = useTheme();
  const [metric, setMetric] = useState('revenue');
  const color = metric === 'revenue' ? theme.palette.primary.main : theme.palette.secondary.main;
  const format = (v) => (metric === 'revenue' ? money(v) : `${v} units`);
  const axis = { fill: theme.palette.text.secondary, fontSize: 12 };

  return (
    <Paper className="card rise" style={{ animationDelay: '250ms' }}>
      <Box className="card-head">
        <Typography variant="h6">Revenue and sales trend</Typography>
        <ToggleButtonGroup size="small" exclusive value={metric} onChange={(_, v) => v && setMetric(v)}>
          <ToggleButton value="revenue">Revenue</ToggleButton>
          <ToggleButton value="sales">Sales</ToggleButton>
        </ToggleButtonGroup>
      </Box>
      {data.length === 0 ? (
        <Typography className="empty">No orders match these filters.</Typography>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid stroke={theme.palette.divider} strokeDasharray="3 5" />
            <XAxis dataKey="label" tick={axis} minTickGap={24} />
            <YAxis tick={axis} width={70} tickFormatter={(v) => v.toLocaleString('en-IN')} />
            <Tooltip
              formatter={(v) => [format(v), metric === 'revenue' ? 'Revenue' : 'Sales']}
              contentStyle={{ background: theme.palette.background.paper, borderColor: theme.palette.divider, borderRadius: 2 }}
            />
            <Line type="linear" dataKey={metric} stroke={color} strokeWidth={3} dot={{ r: 3, strokeWidth: 2 }} activeDot={{ r: 6 }} animationDuration={900} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Paper>
  );
}
