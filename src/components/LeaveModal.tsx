/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect } from 'react';
import {
  Modal,
  Box,
  Typography,
  Divider,
  CircularProgress,
  IconButton,
  Stack,
  Paper,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import NotesIcon from '@mui/icons-material/Notes';
import { useDispatch, useSelector } from 'react-redux';
import { deleteLeave, fetchLeavesByEmployee } from '../features/leaves/leaveSlice';
import { RootState } from '../store/store';

const style = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 520,
  maxHeight: '80vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  borderRadius: 3,
  boxShadow: 24,
  p: 4,
  outline:'none',
};

interface LeaveModalProps {
  open: boolean;
  isAdmin: boolean;
  onClose: () => void;
  employeeId: string;
}

const LeaveModal: React.FC<LeaveModalProps> = ({ open, onClose, employeeId ,isAdmin}) => {
  const dispatch = useDispatch();
  const { leavesByEmployee, loading } = useSelector((state: RootState) => state.leave);

  useEffect(() => {
    if (open && employeeId) {
      dispatch(fetchLeavesByEmployee(employeeId) as any);
    }
  }, [open, employeeId, dispatch]);

  const handleDelete = async (leaveId: string) => {
    try {
      dispatch(deleteLeave(leaveId) as any);
      dispatch(fetchLeavesByEmployee(employeeId) as any); // refresh list
    } catch (error) {
      console.error('Failed to delete leave:', error);
      // You might add snackbar/toast here
    }
  };

  return (
    <Modal open={open} onClose={onClose} >
      <Box sx={style}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" fontWeight={600}>
            🧾 Employee Leave Summary
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Typography variant="subtitle1" fontWeight={500}>
              Total Leaves Availed: <strong>{leavesByEmployee.length}</strong>
            </Typography>

            <Divider sx={{ my: 2 }} />

            {leavesByEmployee.length > 0 ? (
              <Stack spacing={2}>
                {leavesByEmployee.map((leave: any) => (
              <Paper key={leave._id} elevation={1} sx={{ p: 2, position: 'relative' }}>
              {isAdmin && <IconButton
                size="small"
                onClick={() => handleDelete(leave._id)}
                sx={{ position: 'absolute', top: 8, right: 8 }}
                aria-label="delete"
              >
                <DeleteIcon fontSize="small" />
              </IconButton>}
            
              <Typography variant="body2" display="flex" alignItems="center" mb={0.5}>
                <CalendarMonthIcon fontSize="small" sx={{ mr: 1 }} />
                {new Date(leave.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Typography>
            
              <Typography variant="body2" display="flex" alignItems="center" color="text.secondary">
                <NotesIcon fontSize="small" sx={{ mr: 1 }} />
                {leave.reason}
              </Typography>
            </Paper>
            
                ))}
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No leaves availed yet.
              </Typography>
            )}
          </>
        )}
      </Box>
    </Modal>
  );
};

export default LeaveModal;
