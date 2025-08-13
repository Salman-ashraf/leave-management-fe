import { useState } from 'react';
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  InputAdornment,
  IconButton,
  Fade,
} from '@mui/material';
import { Visibility, VisibilityOff, Email, Lock } from '@mui/icons-material';
import axios from '../api/axios';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess } from '../features/auth/authSlice';
import { Navigate, useNavigate } from 'react-router-dom';
import { RootState } from '../store/store';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user } = useSelector((state: RootState) => state.auth);

  if (token && user) {
    return user.isAdmin ? <Navigate to="/admin" /> : <Navigate to="/employee" />;
  }

  const handleSubmit = async () => {
    try {
      const res = await axios.post('/auth/login', { email, password });
      dispatch(loginSuccess({ token: res.data.access_token, user: res.data.user }));
      navigate(res.data.user.isAdmin ? '/admin' : '/employee');
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
       
      }}
    >
      <Container maxWidth="xs">
        <Fade in timeout={500}>
          <Paper
            elevation={6}
            sx={{
              p: 4,
              borderRadius: 4,
              textAlign: 'center',
              backdropFilter: 'blur(10px)',
              backgroundColor: 'rgba(255,255,255,0.9)',
            }}
          >
            <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom sx={{color:'#87be56'}}>
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
              Sign in to continue to your dashboard
            </Typography>

            {error && (
              <Typography variant="body2" color="error" mb={2}>
                {error}
              </Typography>
            )}

            <TextField
              label="Email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Password"
              fullWidth
              margin="normal"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Box mt={3}>
              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={handleSubmit}
                sx={{ borderRadius: 3, py: 1.5, fontWeight: 600 ,backgroundColor:'#87be56' }}
              >
                Sign In
              </Button>
            </Box>

            <Typography variant="body2" mt={3} color="text.secondary">
              Forget Password? <strong>Contact admin</strong>
            </Typography>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};

export default SignIn;
