import { useMemo, useState } from 'react';
import { Alert, Button, Container, CssBaseline, Snackbar, ThemeProvider, createTheme } from '@mui/material';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Filters, { presetRange } from './components/Filters';
import OrderForm from './components/OrderForm';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import useLocalStorage from './hooks/useLocalStorage';
import { createSeedOrders, STATUSES } from './data/seed';
import { filterOrders } from './utils/analytics';

const isOrders = (v) =>
  Array.isArray(v) &&
  v.every(
    (o) =>
      o && [o.id, o.date, o.customer, o.product, o.category].every((x) => typeof x === 'string') &&
      Number.isFinite(o.price) && Number.isFinite(o.quantity) && STATUSES.includes(o.status)
  );
const isFilters = (v) => ['range', 'from', 'to', 'category', 'status'].every((k) => typeof v?.[k] === 'string');

export default function App() {
  const [orders, setOrders] = useLocalStorage('cl-orders', createSeedOrders, isOrders);
  const [filters, setFilters] = useLocalStorage('cl-filters', { range: '90', from: '', to: '', category: 'All', status: 'All' }, isFilters);
  const [mode, setMode] = useLocalStorage('cl-mode', 'light', (v) => v === 'light' || v === 'dark');
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState(null); // { text, undo }
  const location = useLocation();

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: mode === 'light' ? '#0F6B5C' : '#4FD1B5' },
          secondary: { main: '#E4572E' },
          background: mode === 'light' ? { default: '#F6F0E1', paper: '#FFFCF3' } : { default: '#16241F', paper: '#1E302A' },
          divider: mode === 'light' ? '#1B1B1B33' : '#F6F0E133',
        },
        typography: {
          fontFamily: '"Space Grotesk", system-ui, sans-serif',
          h6: { fontFamily: '"DM Serif Display", Georgia, serif', fontSize: '1.4rem' },
          button: { textTransform: 'none', fontWeight: 700 },
        },
        shape: { borderRadius: 2 },
        components: {
          MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
        },
      }),
    [mode]
  );

  // Presets such as "Last 90 days" are worked out from today's date on every visit
  const applied = filters.range === 'custom' ? filters : { ...filters, ...presetRange(Number(filters.range)) };
  const visible = filterOrders(orders, applied);

  // Keeps a copy of the old list so a change can be undone
  const change = (next, text) => {
    setNotice({ text, undo: orders });
    setOrders(next);
  };

  const addOrder = (order) => {
    const last = orders.reduce((max, o) => Math.max(max, Number(o.id.slice(4)) || 0), 1000);
    change([...orders, { ...order, id: `ORD-${last + 1}` }], `ORD-${last + 1} added. Orders outside your filters stay hidden.`);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className={`shell ${mode}`}>
      <Navbar mode={mode} onToggleMode={() => setMode(mode === 'light' ? 'dark' : 'light')} onNewOrder={() => setFormOpen(true)} />
      <Container maxWidth="lg" className="page">
        <Filters filters={applied} setFilters={setFilters} />
        <div key={location.pathname} className="view">
          <Routes>
            <Route path="/" element={<Dashboard orders={visible} filters={applied} />} />
            <Route
              path="/orders"
              element={
                <Orders
                  orders={visible}
                  onStatus={(id, status) => change(orders.map((o) => (o.id === id ? { ...o, status } : o)), `${id} marked ${status}`)}
                  onDelete={(id) => change(orders.filter((o) => o.id !== id), `${id} deleted`)}
                  onRestore={() => change(createSeedOrders(), 'Sample data restored')}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Container>
      </div>
      <OrderForm open={formOpen} onClose={() => setFormOpen(false)} onSave={addOrder} />
      <Snackbar open={Boolean(notice)} autoHideDuration={5000} onClose={(_, reason) => reason !== 'clickaway' && setNotice(null)}>
        <Alert
          severity="success"
          action={<Button color="inherit" size="small" onClick={() => { setOrders(notice.undo); setNotice(null); }}>Undo</Button>}
        >
          {notice?.text}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}
