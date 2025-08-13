/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Box,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { useState, useEffect } from 'react';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: any;
}

const EmployeeFormModal = ({ open, onClose, onSubmit, initialData }: Props) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    isAdmin: false,
    totalLeaves: 20,
    availedLeaves: 0,
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        email: initialData.email || '',
        password: '',
        isAdmin: initialData.isAdmin || false,
        totalLeaves: initialData.totalLeaves || 20,
        availedLeaves: initialData.availedLeaves || 0,
      });
    }
  }, [initialData]);

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? Number(val) : val,
    }));
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (!formData.name.trim()) newErrors.name = 'Name is required';
  
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
  
    if (!initialData && !formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (!initialData && formData.password.trim().length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
  
    const totalLeaves = Number(formData.totalLeaves);
    const availedLeaves = Number(formData.availedLeaves);
  
    if (isNaN(totalLeaves) || totalLeaves < 0) {
      newErrors.totalLeaves = 'Total leaves must be 0 or more';
    } else if (totalLeaves > 50) {
      newErrors.totalLeaves = 'Total leaves cannot exceed 50';
    }
  
    if (isNaN(availedLeaves) || availedLeaves < 0) {
      newErrors.availedLeaves = 'Availed leaves must be 0 or more';
    } else if (availedLeaves > totalLeaves) {
      newErrors.availedLeaves = 'Availed leaves cannot exceed total leaves';
    }
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initialData ? 'Edit Employee' : 'Create Employee'}</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          margin="normal"
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}
          required
        />
        <TextField
          fullWidth
          margin="normal"
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
          required
        />
      {
  !initialData && (
    <TextField
      fullWidth
      margin="normal"
      label="Password"
      name="password"
      type={showPassword ? 'text' : 'password'} // Toggle between 'text' and 'password'
      value={formData.password}
      onChange={handleChange}
      error={!!errors.password}
      helperText={errors.password}
      required
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              onClick={handleClickShowPassword}
              edge="end"
              aria-label="toggle password visibility"
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  )
}
        <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
          <TextField
            fullWidth
            margin="normal"
            label="Total Leaves"
            name="totalLeaves"
            type="number"
            value={formData.totalLeaves}
            onChange={handleChange}
            inputProps={{ min: 0, max: 50 }}
            error={!!errors.totalLeaves}
            helperText={errors.totalLeaves}
          />
          
        </Box>
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.isAdmin}
              onChange={handleChange}
              name="isAdmin"
              sx={{ color: '#87be56', '&.Mui-checked': { color: '#87be56' } }}
            />
          }
          label="Is Admin?"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant='outlined' sx={{color:'#87be56',borderColor:'#87be56'}}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary" sx={{backgroundColor:'#87be56'}}>
          {initialData ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EmployeeFormModal;
