/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    InputAdornment,
    IconButton,
    Box,
  } from '@mui/material';
  import { useState } from 'react';
  import Visibility from '@mui/icons-material/Visibility';
  import VisibilityOff from '@mui/icons-material/VisibilityOff';
  
  interface Props {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: { oldPassword: string; newPassword: string }) => void;
  }
  
  const UpdatePasswordModal = ({ open, onClose, onSubmit, }: Props) => {
    const [formData, setFormData] = useState({
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [show, setShow] = useState({
      old: false,
      new: false,
      confirm: false,
    });
  
    const toggleVisibility = (field: 'old' | 'new' | 'confirm') => {
      setShow((prev) => ({ ...prev, [field]: !prev[field] }));
    };
  
    const handleChange = (e: any) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };
  
    const validate = () => {
      const newErrors: { [key: string]: string } = {};
      if (!formData.oldPassword.trim()) newErrors.oldPassword = 'Old password is required';
      if (!formData.newPassword.trim()) newErrors.newPassword = 'New password is required';
      if (formData.newPassword.length < 6) newErrors.newPassword = 'Minimum 6 characters required';
      if (formData.newPassword !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
  
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };
  
    const handleSubmit = async() => {
      if (!validate()) return;
    const success =await  onSubmit({
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword,
      });
      console.log('success', success);
      if(success as unknown as boolean) {
        setFormData({
          oldPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
        onClose();
      } 
    };
  
    return (
      <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
        <DialogTitle>Update Password</DialogTitle>
        <DialogContent>
          <Box mt={1}>
            <TextField
              fullWidth
              margin="normal"
              label="Old Password"
              name="oldPassword"
              type={show.old ? 'text' : 'password'}
              value={formData.oldPassword}
              onChange={handleChange}
              error={!!errors.oldPassword}
              helperText={errors.oldPassword}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => toggleVisibility('old')} edge="end">
                      {show.old ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
  
            <TextField
              fullWidth
              margin="normal"
              label="New Password"
              name="newPassword"
              type={show.new ? 'text' : 'password'}
              value={formData.newPassword}
              onChange={handleChange}
              error={!!errors.newPassword}
              helperText={errors.newPassword}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => toggleVisibility('new')} edge="end">
                      {show.new ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
  
            <TextField
              fullWidth
              margin="normal"
              label="Confirm New Password"
              name="confirmPassword"
              type={show.confirm ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => toggleVisibility('confirm')} edge="end">
                      {show.confirm ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            Update Password
          </Button>
        </DialogActions>
      </Dialog>
    );
  };
  
  export default UpdatePasswordModal;
  