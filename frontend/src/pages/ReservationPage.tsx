import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  CircularProgress,
  Paper,
} from '@mui/material';
import {
  Event,
  Person,
  Email,
  Phone,
  AccessTime,
  People,
  Notes,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import axios from 'axios';

interface ReservationForm {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  reservation_date: string;
  reservation_time: string;
  party_size: number;
  special_requests: string;
}

const ReservationPage = () => {
  const [formData, setFormData] = useState<ReservationForm>({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    reservation_date: '',
    reservation_time: '',
    party_size: 2,
    special_requests: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const availableTimes = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
    '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
    '21:00'
  ];

  const handleInputChange = (field: keyof ReservationForm) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any
  ) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.customer_name.trim()) {
      setError('Please enter your name');
      return false;
    }
    if (!formData.customer_email.trim()) {
      setError('Please enter your email');
      return false;
    }
    if (!formData.customer_phone.trim()) {
      setError('Please enter your phone number');
      return false;
    }
    if (!formData.reservation_date) {
      setError('Please select a date');
      return false;
    }
    if (!formData.reservation_time) {
      setError('Please select a time');
      return false;
    }
    if (formData.party_size < 1 || formData.party_size > 12) {
      setError('Party size must be between 1 and 12');
      return false;
    }

    // Check if date is in the future
    const selectedDate = new Date(formData.reservation_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate <= today) {
      setError('Please select a future date');
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post('http://localhost:8000/api/reservations', formData);
      
      if (response.data.success) {
        setSuccess(`Reservation confirmed! Your reservation number is: ${response.data.data.reservation_number}`);
        setFormData({
          customer_name: '',
          customer_email: '',
          customer_phone: '',
          reservation_date: '',
          reservation_time: '',
          party_size: 2,
          special_requests: '',
        });
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to make reservation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  // Get maximum date (30 days from now)
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(139, 69, 19, 0.9), rgba(93, 47, 15, 0.8)), url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          py: 12,
          color: 'white',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h2"
              sx={{
                fontFamily: 'Playfair Display',
                fontWeight: 700,
                mb: 2,
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              }}
            >
              Make a Reservation
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Reserve your table for an unforgettable dining experience
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Reservation Form */}
      <Container maxWidth="md" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card elevation={8} sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h4"
                align="center"
                sx={{
                  mb: 4,
                  fontFamily: 'Playfair Display',
                  fontWeight: 600,
                  color: 'primary.main',
                }}
              >
                Book Your Table
              </Typography>

              {success && (
                <Alert severity="success" sx={{ mb: 3 }}>
                  {success}
                </Alert>
              )}

              {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, mb: 3 }}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={formData.customer_name}
                    onChange={handleInputChange('customer_name')}
                    InputProps={{
                      startAdornment: <Person sx={{ mr: 1, color: 'action.active' }} />,
                    }}
                    required
                  />
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={formData.customer_email}
                    onChange={handleInputChange('customer_email')}
                    InputProps={{
                      startAdornment: <Email sx={{ mr: 1, color: 'action.active' }} />,
                    }}
                    required
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, mb: 3 }}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={formData.customer_phone}
                    onChange={handleInputChange('customer_phone')}
                    InputProps={{
                      startAdornment: <Phone sx={{ mr: 1, color: 'action.active' }} />,
                    }}
                    placeholder="+62"
                    required
                  />
                  <FormControl fullWidth>
                    <InputLabel>Party Size</InputLabel>
                    <Select
                      value={formData.party_size}
                      onChange={handleInputChange('party_size')}
                      startAdornment={<People sx={{ mr: 1, color: 'action.active' }} />}
                      label="Party Size"
                    >
                      {[...Array(12)].map((_, i) => (
                        <MenuItem key={i + 1} value={i + 1}>
                          {i + 1} {i + 1 === 1 ? 'Person' : 'People'}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, mb: 3 }}>
                  <TextField
                    fullWidth
                    label="Reservation Date"
                    type="date"
                    value={formData.reservation_date}
                    onChange={handleInputChange('reservation_date')}
                    InputProps={{
                      startAdornment: <Event sx={{ mr: 1, color: 'action.active' }} />,
                    }}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    inputProps={{
                      min: getMinDate(),
                      max: getMaxDate(),
                    }}
                    required
                  />
                  <FormControl fullWidth>
                    <InputLabel>Reservation Time</InputLabel>
                    <Select
                      value={formData.reservation_time}
                      onChange={handleInputChange('reservation_time')}
                      startAdornment={<AccessTime sx={{ mr: 1, color: 'action.active' }} />}
                      label="Reservation Time"
                    >
                      {availableTimes.map((time) => (
                        <MenuItem key={time} value={time}>
                          {time}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                <TextField
                  fullWidth
                  label="Special Requests (Optional)"
                  multiline
                  rows={3}
                  value={formData.special_requests}
                  onChange={handleInputChange('special_requests')}
                  InputProps={{
                    startAdornment: <Notes sx={{ mr: 1, color: 'action.active', alignSelf: 'flex-start', mt: 1 }} />,
                  }}
                  placeholder="Any special requests or dietary requirements..."
                  sx={{ mb: 4 }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={loading}
                  sx={{
                    py: 2,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderRadius: 3,
                  }}
                >
                  {loading ? <CircularProgress size={24} /> : 'Make Reservation'}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </motion.div>

        {/* Information Cards */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, mt: 6 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ flex: 1 }}
          >
            <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'grey.50' }}>
              <AccessTime sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" color="primary.main" sx={{ mb: 1 }}>
                Opening Hours
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Monday - Sunday<br />
                9:00 AM - 9:00 PM
              </Typography>
            </Paper>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{ flex: 1 }}
          >
            <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'grey.50' }}>
              <People sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" color="primary.main" sx={{ mb: 1 }}>
                Group Size
              </Typography>
              <Typography variant="body2" color="text.secondary">
                We accommodate parties<br />
                from 1 to 12 people
              </Typography>
            </Paper>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{ flex: 1 }}
          >
            <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'grey.50' }}>
              <Event sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" color="primary.main" sx={{ mb: 1 }}>
                Advance Booking
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Book up to 30 days<br />
                in advance
              </Typography>
            </Paper>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default ReservationPage;
