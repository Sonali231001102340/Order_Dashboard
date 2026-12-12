import { Button, MenuItem, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import StatusChip from './StatusChip';
import { STATUSES } from '../data/seed';
import { prettyDate } from '../utils/date';
import { money, total } from '../utils/analytics';

// Pass onStatus and onDelete to make the table editable
export default function OrderTable({ orders, onStatus, onDelete }) {
  if (!orders.length) return <Typography className="empty">No orders match these filters.</Typography>;
  const editable = Boolean(onStatus);

  return (
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            {['Order', 'Date', 'Customer', 'Product', 'Category', 'Qty', 'Amount', 'Status'].map((h) => (
              <TableCell key={h}>{h}</TableCell>
            ))}
            {editable && <TableCell>Action</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((o, i) => (
            <TableRow key={o.id} hover className="row" style={{ animationDelay: `${i * 35}ms` }}>
              <TableCell>{o.id}</TableCell>
              <TableCell>{prettyDate(o.date)}</TableCell>
              <TableCell>{o.customer}</TableCell>
              <TableCell>{o.product}</TableCell>
              <TableCell>{o.category}</TableCell>
              <TableCell>{o.quantity}</TableCell>
              <TableCell>{money(total(o))}</TableCell>
              <TableCell>
                {editable ? (
                  <Select variant="standard" disableUnderline value={o.status} onChange={(e) => onStatus(o.id, e.target.value)}
                    renderValue={(v) => <StatusChip status={v} />} inputProps={{ 'aria-label': `Status of ${o.id}` }}>
                    {STATUSES.map((s) => <MenuItem key={s} value={s}><StatusChip status={s} /></MenuItem>)}
                  </Select>
                ) : (
                  <StatusChip status={o.status} />
                )}
              </TableCell>
              {editable && (
                <TableCell>
                  <Button size="small" color="error" onClick={() => onDelete(o.id)}>Delete</Button>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
