import { Box, Button, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';

// Sidebar on wide screens, top bar on phones
export default function Navbar({ mode, onToggleMode, onNewOrder }) {
  return (
    <Box component="aside" className="side">
      <Typography variant="h6" className="brand">Cart<em>Ledger</em></Typography>
      <Box component="nav" className="links">
        <NavLink to="/" end>Overview</NavLink>
        <NavLink to="/orders">Order book</NavLink>
      </Box>
      <Box className="side-actions">
        <Button variant="contained" color="secondary" onClick={onNewOrder}>+ New order</Button>
        <Button color="inherit" onClick={onToggleMode}>{mode === 'light' ? 'Night shift' : 'Day shift'}</Button>
      </Box>
    </Box>
  );
}
