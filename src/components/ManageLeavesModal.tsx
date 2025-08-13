/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button,
  Grid, Typography, IconButton,
  TextField
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { useDispatch, useSelector } from 'react-redux';
import { createLeaves, resetLeaveStatus } from '../features/leaves/leaveSlice';
import { RootState, AppDispatch } from '../store/store';
import { fetchEmployees } from '../features/employees/employeeSlice';

interface LeaveEntry {
  date: Date | null;
  reason: string;
}

const ManageLeavesModal = ({
  open,
  onClose,
  employeeId,
}: {
  open: boolean;
  onClose: () => void;
  employeeId: string;
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, success, error } = useSelector((state: RootState) => state.leave);

  const [leaves, setLeaves] = useState<LeaveEntry[]>([{ date: null, reason: '' }]);

  const handleAddRow = () => {
    setLeaves([...leaves, { date: null, reason: '' }]);
  };

  const handleChange = (index: number, field: keyof LeaveEntry, value: any) => {
    const updated = [...leaves];
    updated[index][field] = value;
    setLeaves(updated);
  };

  const handleRemoveRow = (index: number) => {
    const updated = leaves.filter((_, i) => i !== index);
    setLeaves(updated.length ? updated : [{ date: null, reason: '' }]);
  };

  const handleSubmit = () => {
    const formattedLeaves = leaves.map(l => ({
      date: l.date ? l.date.toISOString().split('T')[0] : '',
      reason: l.reason,
    }));
    dispatch(createLeaves({ employee: employeeId, leaves: formattedLeaves }));
    dispatch(fetchEmployees() as any);
    handleClose();
  };

  const handleClose = () => {
    dispatch(resetLeaveStatus());
    setLeaves([{ date: null, reason: '' }]);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Leaves</DialogTitle>
      <DialogContent>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          {leaves.map((leave, index) => (
            <Grid container spacing={2} alignItems="center" key={index} sx={{ mb: 2 }}>
              <Grid size={{xs:5}}>
                <DatePicker
                  label="Date"
                  value={leave.date}
                  onChange={(newDate) => handleChange(index, 'date', newDate)}
                  slotProps={{ textField: { fullWidth: true } }}
                  sx={{color:'#87be56'}}
                />
              </Grid>
              <Grid size={{xs:5}}>
                <TextField
                  type="text"
                  placeholder="Reason"
                  value={leave.reason}
                  onChange={(e) => handleChange(index, 'reason', e.target.value)}
                  style={{  padding: '10px', borderRadius: 4, }}
                />
              </Grid>
              <Grid size={{xs:2}}>
                <IconButton onClick={() => handleRemoveRow(index)}  sx={{border:'1px solid ',height:'48px',width:'48px',borderRadius:'4px'}} >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Grid>
            </Grid>
          ))}
        </LocalizationProvider>

        <Button startIcon={<AddIcon />} onClick={handleAddRow} sx={{color:'#87be56'}}>
          Add More
        </Button>

        {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
        {success && <Typography color="primary" sx={{ mt: 2 }}>Leaves added successfully!</Typography>}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} variant='outlined' sx={{color:'#87be56',borderColor:'#87be56'}}>Close</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={loading} sx={{backgroundColor:'#87be56'}}>
          {loading ? 'Submitting...' : 'Submit'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ManageLeavesModal;
