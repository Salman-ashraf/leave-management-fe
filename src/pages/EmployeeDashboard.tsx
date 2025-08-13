/* eslint-disable @typescript-eslint/no-explicit-any */
// pages/EmployeeDetailsPage.tsx

import { useEffect, useState } from 'react';
import {
  Container, Typography, Card, CardContent, CircularProgress,
  Box,
  Fab,
  Tooltip
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import type { RootState, AppDispatch } from '../store/store';
import { fetchSingleEmployee } from '../features/employees/employeeDetailsSlice';
import LeaveModal from '../components/LeaveModal';
import UpdatePasswordModal from '../components/UpdatePasswordModal';
import PasswordIcon from '@mui/icons-material/Password';
import { changePasswordThunk } from '../features/auth/authSlice';
import { toast, ToastContainer } from 'react-toastify';
import NavBar from '../components/NavBar';
const EmployeeDetailsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [activeModal, setActiveModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const location = useLocation();
  const { data: employee, loading, error } = useSelector((state: RootState) => state.employeeData) as {
    data: {_id:string; name: string; totalLeaves: number; availedLeaves: number; pendingLeaves?: number } | null;
    loading: boolean;
    error: string | null;
  };

  useEffect(() => {
    let id: string | undefined;

    // If admin navigated here, ID is passed in state
    if (location.state?.userId) {
      id = location.state.userId;
    } else {
      // Otherwise use ID from localStorage (for regular employee)
      const stored = localStorage.getItem('auth');
      try {
        const { user } = JSON.parse(stored || '{}');
        id = user?.id;
      } catch (e) {
        console.error('Invalid auth in localStorage');
      }
    }

    if (id) {
      dispatch(fetchSingleEmployee(id));
    }
  }, [dispatch, location.state]);

  if (loading) {
    return <Container sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /></Container>;
  }

  if (error) return <Typography color="error">{error}</Typography>;
  if (!employee) return null;
  const handlePasswordUpdate = async ({ oldPassword, newPassword }: { oldPassword: string; newPassword: string }) => {
    // API call to update password

      try {
        const res = await dispatch(
          changePasswordThunk({ oldPassword, newPassword , userId: employee._id })
        ).unwrap();
        toast.success(res.message);
        setShowPasswordModal(false);
        return true
      } catch (err: any) {
        toast.error(err);
        return false
      }
    
  };

  return (
    <>
      <NavBar/>
    <Container sx={{mt:'105px'}}>

<Box sx={{ position: 'fixed', top: 85,right: 16 }}>
        <Fab variant="extended"  onClick={()=>setShowPasswordModal(true)} sx={{textTransform:'capitalize'}}>
  <PasswordIcon sx={{ mr: 1 }}/>
  Update Password
</Fab>

        
      </Box>
      <Typography variant="h4" mt={4} mb={2}>
        👤 {employee.name}
      </Typography>
      <ToastContainer/>
    {activeModal &&  <LeaveModal
          open
          onClose={() => setActiveModal(false)}
          employeeId={employee._id}
          isAdmin={false} 
        />}

<UpdatePasswordModal
  open={showPasswordModal}
  onClose={() => setShowPasswordModal(false)}
  onSubmit={handlePasswordUpdate}
/>

      <Grid container spacing={3}>
        <Grid size={{ xs:12, md:4}}>
          <Card sx={{ bgcolor: '#e0f7fa' }}>
            <CardContent>
              <Typography variant="h6">Total Leaves</Typography>
              <Typography variant="h4">{employee.totalLeaves}</Typography>
            </CardContent>
          </Card>
        </Grid>

      <Tooltip title="Click to view details" arrow>  
        <Grid size={{ xs:12, md:4}}>
          <Card sx={{ bgcolor: '#ffe0b2',cursor:'pointer' }} onClick={() => setActiveModal(true)} >
            <CardContent>
              <Typography variant="h6">Availed Leaves</Typography>
              <Typography variant="h4">{employee.availedLeaves}</Typography>
            </CardContent>
          </Card>
        </Grid>

       </Tooltip>
      </Grid>
    </Container>
    </>
  );
};

export default EmployeeDetailsPage;
