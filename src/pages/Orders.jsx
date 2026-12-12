import { useState } from 'react';
import { Box, Button, Pagination, Paper, TextField, Typography } from '@mui/material';
import OrderTable from '../components/OrderTable';

const PER_PAGE = 10;

export default function Orders({ orders, onStatus, onDelete, onRestore }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const text = query.trim().toLowerCase();
  const matches = orders
    .filter((o) => `${o.id} ${o.customer} ${o.product}`.toLowerCase().includes(text))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const pages = Math.max(1, Math.ceil(matches.length / PER_PAGE));
  const current = Math.min(page, pages);

  return (
    <Paper className="card rise">
      <Box className="card-head">
        <Typography variant="h6">All orders ({matches.length})</Typography>
        <TextField size="small" label="Search order, customer or product" value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }} sx={{ minWidth: 280 }} />
      </Box>
      <OrderTable orders={matches.slice((current - 1) * PER_PAGE, current * PER_PAGE)} onStatus={onStatus} onDelete={onDelete} />
      <Box className="card-head" sx={{ mt: 2 }}>
        <Pagination count={pages} page={current} onChange={(_, p) => setPage(p)} color="primary" />
        <Button color="inherit" onClick={onRestore}>Restore sample data</Button>
      </Box>
    </Paper>
  );
}
