import { Box, Button, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import TrendChart from '../components/TrendChart';
import StatusPie from '../components/StatusPie';
import OrderTable from '../components/OrderTable';
import { buildTrend, money, statusBreakdown, summarize } from '../utils/analytics';

export default function Dashboard({ orders, filters }) {
  const stats = summarize(orders);
  const count = (n) => Math.round(n).toLocaleString('en-IN');
  const recent = [...orders].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, 6);

  return (
    <>
      <Box className="stats">
        <StatCard label="Revenue" value={stats.revenue} format={money} hint="Excludes cancelled orders" color="#0F6B5C" delay={0} />
        <StatCard label="Sales" value={stats.sales} format={count} hint="Units, excluding cancelled" color="#E4572E" delay={60} />
        <StatCard label="Orders" value={stats.orders} format={count} hint="All matching orders" color="#E9A81C" delay={120} />
        <StatCard label="Customers" value={stats.customers} format={count} hint="Unique customers" color="#8C4A7E" delay={180} />
      </Box>
      <Box className="charts">
        <TrendChart data={buildTrend(orders, filters.from, filters.to)} />
        <StatusPie data={statusBreakdown(orders)} />
      </Box>
      <Paper className="card rise" style={{ animationDelay: '400ms' }}>
        <Box className="card-head">
          <Typography variant="h6">Recent orders</Typography>
          <Button component={Link} to="/orders">View all orders</Button>
        </Box>
        <OrderTable orders={recent} />
      </Paper>
    </>
  );
}
