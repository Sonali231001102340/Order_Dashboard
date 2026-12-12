import { Box, Paper, Typography, useTheme } from '@mui/material';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { STATUS_COLORS } from '../data/seed';

export default function StatusPie({ data }) {
  const theme = useTheme();
  const sum = data.reduce((s, d) => s + d.value, 0);

  return (
    <Paper className="card rise" style={{ animationDelay: '320ms' }}>
      <Typography variant="h6">Order status</Typography>
      {data.length === 0 ? (
        <Typography className="empty">No orders match these filters.</Typography>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} startAngle={90} endAngle={-270} animationDuration={900}>
                {data.map((d) => <Cell key={d.name} fill={STATUS_COLORS[d.name]} stroke={theme.palette.background.paper} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <Box className="legend">
            {data.map((d) => (
              <span key={d.name}>
                <i style={{ background: STATUS_COLORS[d.name] }} />
                {d.name}: <b>{d.value}</b> ({Math.round((d.value / sum) * 100)}%)
              </span>
            ))}
          </Box>
        </>
      )}
    </Paper>
  );
}
