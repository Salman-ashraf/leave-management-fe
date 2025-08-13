/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Paper,
  Tooltip,
  Fab,
  Box,
  Skeleton,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SettingsIcon from '@mui/icons-material/Settings';
import { toast, ToastContainer } from 'react-toastify';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { fetchEmployees, removeEmployee } from '../features/employees/employeeSlice';
import { createEmployee, updateEmployee } from '../api/employeeAPI';
import EmployeeFormModal from '../components/EmployeeFormModal';
import ManageLeavesModal from '../components/ManageLeavesModal';
import LeaveModal from '../components/LeaveModal';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import { useNavigate } from 'react-router';
import NavBar from '../components/NavBar';

interface Employee {
  _id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  availedLeaves: number;
  totalLeaves: number;
}

type ModalType = 'create' | 'edit' | 'viewLeaves' | 'manageLeaves' | null;

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state: RootState) => state.employees);

  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleNavigate = (id:string)=>{
      navigate('/employee', { state: { userId: id } })
    }
  useEffect(() => {
    dispatch(fetchEmployees() as any);
  }, [dispatch]);

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };
  
  const handleConfirmClose = async (confirmed: boolean) => {
    setConfirmOpen(false);
    if (confirmed && deleteId) {
      try {
        await dispatch(removeEmployee(deleteId) as any);
        await dispatch(fetchEmployees() as any);
        toast.success('Employee deleted');
      } catch (error: any) {
        console.error('Error deleting employee', error?.response?.data?.message);
        toast.error(error?.response?.data?.message || 'Failed to delete employee');
      } finally {
        setDeleteId(null);
      }
    } else {
      setDeleteId(null);
    }
  };
  

  const handleCreate = async (data: Employee) => {
    try {
      await createEmployee(data);
      dispatch(fetchEmployees() as any);
      setActiveModal(null);
      toast.success('Employee created successfully');
    } catch (error:any) {
      console.error('Error deleting employee', error?.response?.data?.message);
      toast.error(error?.response?.data?.message || 'Failed to delete employee');
   
    }
  };

  const handleEdit = async (data: Employee) => {
    if (!selectedEmployee) return;
    try {
      await updateEmployee(selectedEmployee._id, data);
      dispatch(fetchEmployees() as any);
      setActiveModal(null);
      toast.success('Employee updated');
    } catch (error) {
      console.error('Error updating employee', error);
      toast.error('Failed to update employee');
    }
  };

  const handleOpenModal = (modal: ModalType, employee?: Employee) => {
    setSelectedEmployee(employee ?? null);
    setActiveModal(modal);
  };

  return (
    <>
<NavBar/>
    <Container sx={{ mt: '105px' }}>
      <Typography variant="h4" gutterBottom fontWeight={600}>
        👥 Employee Management
      </Typography>
      <ConfirmDeleteDialog open={confirmOpen} onClose={handleConfirmClose} />
      <Paper elevation={3} sx={{ p: 2 }}>
        {loading ? (
          <Skeleton variant="rectangular" height={300} />
        ) : (
          <Table >
            <TableHead>
              <TableRow>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Admin</strong></TableCell>
                <TableCell><strong>Total Leaves</strong></TableCell>
                <TableCell><strong>Availed Leaves</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {list.map((emp: Employee) => (
                <TableRow key={emp._id}>
                  <TableCell onClick={() => handleNavigate(emp._id)} sx={{cursor:'pointer',fontWeight:500}}>
                    <Typography variant="body1" fontWeight={600} color="#87be56" sx={{textTransform:'capitalize'}}>
                    {emp.name}

                    </Typography>
                    
                    </TableCell>
                  <TableCell>{emp.email}</TableCell>
                  <TableCell>{emp.isAdmin ? '✅' : '❌'}</TableCell>
                  <TableCell>{emp.totalLeaves}</TableCell>
                  <TableCell>{emp.availedLeaves}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="View Leaves">
                      <IconButton onClick={() => handleOpenModal('viewLeaves', emp)}>
                        <VisibilityIcon color="primary" sx={{color:'#87be56'}}/>
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton onClick={() => handleOpenModal('edit', emp)} >
                        <EditIcon color="info" sx={{color:'#87be56'}}/>
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton onClick={() => handleDeleteClick(emp._id)} >
                        <DeleteIcon color="error" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Manage Leaves">
                      <IconButton onClick={() => handleOpenModal('manageLeaves', emp)}>
                        <SettingsIcon sx={{ color: "#87be56"}} />
                      </IconButton>
                    </Tooltip>

                   

                
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>

      <Box sx={{ position: 'fixed', top: 85, right: 16 }}>
        <Tooltip title="Add Employee">
          <Fab color="secondary" onClick={() => handleOpenModal('create')} sx={{backgroundColor:'#87be56',":hover":{backgroundColor:'#517234'}}}>
            <AddIcon />
          </Fab>
        </Tooltip>
      </Box>

      <ToastContainer />

      {(activeModal === 'create' || activeModal === 'edit') && (
        <EmployeeFormModal
          open
          onClose={() => setActiveModal(null)}
          onSubmit={activeModal === 'edit' ? handleEdit : handleCreate}
          initialData={activeModal === 'edit' ? selectedEmployee : null}
        />
      )}

      {activeModal === 'manageLeaves' && selectedEmployee && (
        <ManageLeavesModal
          open
          onClose={() => setActiveModal(null)}
          employeeId={selectedEmployee._id}
        />
      )}

      {activeModal === 'viewLeaves' && selectedEmployee && (
        <LeaveModal
          open
          onClose={() => setActiveModal(null)}
          employeeId={selectedEmployee._id}
          isAdmin={true} // Pass isAdmin prop to LeaveModal
        />
      )}
    </Container>    </>
  );
};

export default AdminDashboard;
