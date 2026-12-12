import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField } from '@mui/material';
import { CATEGORIES, STATUSES } from '../data/seed';
import { toKey } from '../utils/date';

const blank = () => ({ customer: '', product: '', category: CATEGORIES[0], quantity: '1', price: '', status: 'Pending', date: toKey(new Date()) });

export default function OrderForm({ open, onClose, onSave }) {
  const [form, setForm] = useState(blank);
  const [tried, setTried] = useState(false);

  const errors = {
    customer: !form.customer.trim() && 'Enter the customer name',
    product: !form.product.trim() && 'Enter the product',
    quantity: !(Number.isInteger(Number(form.quantity)) && Number(form.quantity) > 0) && 'Whole number above 0',
    price: !(Number(form.price) > 0) && 'Price above 0',
    date: !form.date && 'Pick a date',
  };

  const props = (name, label, extra) => ({
    label,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
    error: tried && Boolean(errors[name]),
    helperText: (tried && errors[name]) || '',
    ...extra,
  });

  const close = () => {
    setForm(blank());
    setTried(false);
    onClose();
  };

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    onSave({ ...form, customer: form.customer.trim(), product: form.product.trim(), quantity: Number(form.quantity), price: Number(form.price) });
    close();
  };

  return (
    <Dialog open={open} onClose={close} fullWidth maxWidth="xs">
      <form onSubmit={submit} noValidate>
        <DialogTitle>New order</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField {...props('customer', 'Customer')} />
            <TextField {...props('product', 'Product')} />
            <TextField select {...props('category', 'Category')}>
              {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </TextField>
            <TextField type="number" {...props('quantity', 'Quantity')} />
            <TextField type="number" {...props('price', 'Price per unit (₹)')} />
            <TextField select {...props('status', 'Status')}>
              {STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </TextField>
            <TextField type="date" {...props('date', 'Order date', { slotProps: { inputLabel: { shrink: true } } })} />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={close}>Cancel</Button>
          <Button type="submit" variant="contained">Save order</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
