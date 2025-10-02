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
  Divider,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  LocationOn,
  TableRestaurant,
  DeliveryDining,
  TakeoutDining,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import axios from 'axios';

interface OrderItem {
  id: number;
  quantity: number;
  name?: string;
  price?: number;
}

interface OrderForm {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  items: OrderItem[];
  total_amount: number;
  order_type: 'dine_in' | 'takeaway' | 'delivery';
  table_number?: number;
  delivery_address?: string;
}

const OrderPage = () => {
  const [formData, setFormData] = useState<OrderForm>({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    items: [
      { id: 1, quantity: 2, name: 'Espresso', price: 25000 },
      { id: 7, quantity: 1, name: 'Croissant', price: 25000 },
    ],
    total_amount: 75000,
    order_type: 'dine_in',
    table_number: undefined,
    delivery_address: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof OrderForm) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any
  ) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOrderTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const orderType = event.target.value as 'dine_in' | 'takeaway' | 'delivery';
    setFormData(prev => ({
      ...prev,
      order_type: orderType,
      table_number: orderType === 'dine_in' ? prev.table_number : undefined,
      delivery_address: orderType === 'delivery' ? prev.delivery_address : '',
    }));
  };

  const updateItemQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      // Remove item
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter(item => item.id !== itemId)
      }));
    } else {
      // Update quantity
      setFormData(prev => ({
        ...prev,
        items: prev.items.map(item =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      }));
    }
    
    // Recalculate total
    calculateTotal();
  };

  const calculateTotal = () => {
    const total = formData.items.reduce((sum, item) => {
      return sum + (item.price || 0) * item.quantity;
    }, 0);
    
    setFormData(prev => ({
      ...prev,
      total_amount: total
    }));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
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
    if (formData.items.length === 0) {
      setError('Please add items to your order');
      return false;
    }
    if (formData.order_type === 'dine_in' && !formData.table_number) {
      setError('Please select a table number');
      return false;
    }
    if (formData.order_type === 'delivery' && !formData.delivery_address?.trim()) {
      setError('Please enter delivery address');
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
      const response = await axios.post('http://localhost:8000/api/orders', formData);
      
      if (response.data.success) {
        setSuccess(`Order placed successfully! Your order number is: ${response.data.data.order_number}`);
        // Reset form
        setFormData({
          customer_name: '',
          customer_email: '',
          customer_phone: '',
          items: [],
          total_amount: 0,
          order_type: 'dine_in',
          table_number: undefined,
          delivery_address: '',
        });
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(139, 69, 19, 0.9), rgba(93, 47, 15, 0.8)), url(https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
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
              Place Your Order
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Complete your order details for pickup, delivery, or dine-in
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Order Form */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: 4 }}>
          {/* Order Summary */}
          <Box sx={{ flex: 1 }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card elevation={4} sx={{ borderRadius: 3, mb: 4 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 3,
                      fontFamily: 'Playfair Display',
                      fontWeight: 600,
                      color: 'primary.main',
                    }}
                  >
                    Order Summary
                  </Typography>

                  {formData.items.map((item) => (
                    <Box key={item.id} sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body1" fontWeight="medium">
                          {item.name}
                        </Typography>
                        <Typography variant="body1" color="primary.main" fontWeight="bold">
                          {formatPrice((item.price || 0) * item.quantity)}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Button
                          size="small"
                          onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                          sx={{ minWidth: 30, height: 30 }}
                        >
                          -
                        </Button>
                        <Typography variant="body2">Qty: {item.quantity}</Typography>
                        <Button
                          size="small"
                          onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                          sx={{ minWidth: 30, height: 30 }}
                        >
                          +
                        </Button>
                        <Typography variant="body2" color="text.secondary" sx={{ ml: 'auto' }}>
                          {formatPrice(item.price || 0)} each
                        </Typography>
                      </Box>
                      <Divider sx={{ mt: 1 }} />
                    </Box>
                  ))}

                  <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                    <Typography variant="h6" color="primary.main" fontWeight="bold">
                      Total: {formatPrice(formData.total_amount)}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Box>

          {/* Order Form */}
          <Box sx={{ flex: 1.5 }}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card elevation={4} sx={{ borderRadius: 3 }}>
                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 4,
                      fontFamily: 'Playfair Display',
                      fontWeight: 600,
                      color: 'primary.main',
                    }}
                  >
                    Customer Details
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

                    <TextField
                      fullWidth
                      label="Phone Number"
                      value={formData.customer_phone}
                      onChange={handleInputChange('customer_phone')}
                      InputProps={{
                        startAdornment: <Phone sx={{ mr: 1, color: 'action.active' }} />,
                      }}
                      placeholder="+62"
                      sx={{ mb: 4 }}
                      required
                    />

                    <FormControl component="fieldset" sx={{ mb: 4 }}>
                      <FormLabel component="legend" sx={{ mb: 2, color: 'primary.main', fontWeight: 600 }}>
                        Order Type
                      </FormLabel>
                      <RadioGroup value={formData.order_type} onChange={handleOrderTypeChange}>
                        <FormControlLabel
                          value="dine_in"
                          control={<Radio />}
                          label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <TableRestaurant />
                              <span>Dine In</span>
                            </Box>
                          }
                        />
                        <FormControlLabel
                          value="takeaway"
                          control={<Radio />}
                          label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <TakeoutDining />
                              <span>Takeaway</span>
                            </Box>
                          }
                        />
                        <FormControlLabel
                          value="delivery"
                          control={<Radio />}
                          label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <DeliveryDining />
                              <span>Delivery</span>
                            </Box>
                          }
                        />
                      </RadioGroup>
                    </FormControl>

                    {formData.order_type === 'dine_in' && (
                      <FormControl fullWidth sx={{ mb: 3 }}>
                        <InputLabel>Table Number</InputLabel>
                        <Select
                          value={formData.table_number || ''}
                          onChange={handleInputChange('table_number')}
                          label="Table Number"
                        >
                          {[...Array(20)].map((_, i) => (
                            <MenuItem key={i + 1} value={i + 1}>
                              Table {i + 1}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}

                    {formData.order_type === 'delivery' && (
                      <TextField
                        fullWidth
                        label="Delivery Address"
                        multiline
                        rows={3}
                        value={formData.delivery_address}
                        onChange={handleInputChange('delivery_address')}
                        InputProps={{
                          startAdornment: <LocationOn sx={{ mr: 1, color: 'action.active', alignSelf: 'flex-start', mt: 1 }} />,
                        }}
                        placeholder="Enter your complete delivery address..."
                        sx={{ mb: 3 }}
                        required
                      />
                    )}

                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      disabled={loading || formData.items.length === 0}
                      sx={{
                        py: 2,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        borderRadius: 3,
                      }}
                    >
                      {loading ? <CircularProgress size={24} /> : `Place Order - ${formatPrice(formData.total_amount)}`}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default OrderPage;
