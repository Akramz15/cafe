import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Button,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  Coffee,
  Restaurant,
  Cake,
  Star,
  ShoppingCart,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import axios from 'axios';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular: boolean;
}

interface MenuData {
  beverages: MenuItem[];
  food: MenuItem[];
  desserts: MenuItem[];
}

const MenuPage = () => {
  const [menuData, setMenuData] = useState<MenuData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const [cart, setCart] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8000/api/menu');
      setMenuData(response.data.data);
    } catch (err) {
      setError('Failed to load menu. Please try again later.');
      console.error('Error fetching menu:', err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (itemId: number) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  const tabs = [
    { label: 'All', icon: <Restaurant /> },
    { label: 'Beverages', icon: <Coffee /> },
    { label: 'Food', icon: <Restaurant /> },
    { label: 'Desserts', icon: <Cake /> },
  ];

  const getAllItems = (): MenuItem[] => {
    if (!menuData) return [];
    return [...menuData.beverages, ...menuData.food, ...menuData.desserts];
  };

  const getFilteredItems = (): MenuItem[] => {
    if (!menuData) return [];
    
    switch (selectedTab) {
      case 0:
        return getAllItems();
      case 1:
        return menuData.beverages;
      case 2:
        return menuData.food;
      case 3:
        return menuData.desserts;
      default:
        return [];
    }
  };

  const ItemCard = ({ item, index }: { item: MenuItem; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 16px 48px rgba(0,0,0,0.15)',
          },
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="220"
            image={item.image}
            alt={item.name}
            sx={{ objectFit: 'cover' }}
          />
          {item.popular && (
            <Chip
              label="Popular"
              icon={<Star />}
              sx={{
                position: 'absolute',
                top: 12,
                left: 12,
                bgcolor: 'orange',
                color: 'white',
                fontWeight: 'bold',
              }}
            />
          )}
        </Box>
        
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant="h6"
            sx={{
              mb: 1,
              fontFamily: 'Playfair Display',
              fontWeight: 600,
              color: 'primary.main',
            }}
          >
            {item.name}
          </Typography>
          
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2, flexGrow: 1, lineHeight: 1.5 }}
          >
            {item.description}
          </Typography>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Typography
              variant="h6"
              color="primary.main"
              fontWeight="bold"
            >
              {formatPrice(item.price)}
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {cart[item.id] && (
                <Chip
                  label={cart[item.id]}
                  size="small"
                  sx={{ bgcolor: 'primary.main', color: 'white' }}
                />
              )}
              <Button
                variant="contained"
                size="small"
                startIcon={<ShoppingCart />}
                onClick={() => addToCart(item.id)}
                sx={{
                  borderRadius: 20,
                  minWidth: 'auto',
                  px: 2,
                }}
              >
                Add
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Button variant="contained" onClick={fetchMenu}>
            Retry
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(139, 69, 19, 0.9), rgba(93, 47, 15, 0.8)), url(https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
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
              Our Menu
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Discover our carefully crafted selection of premium beverages, delicious food, and delightful desserts
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Menu Content */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Category Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{
              '& .MuiTab-root': {
                minHeight: 64,
                fontWeight: 600,
                fontSize: '1rem',
              },
            }}
          >
            {tabs.map((tab, index) => (
              <Tab
                key={index}
                label={tab.label}
                icon={tab.icon}
                iconPosition="start"
                sx={{
                  color: selectedTab === index ? 'primary.main' : 'text.secondary',
                }}
              />
            ))}
          </Tabs>
        </Box>

        {/* Cart Summary */}
        {Object.keys(cart).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Alert
              severity="info"
              sx={{
                mb: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Box>
                <Typography variant="body1" fontWeight="bold">
                  {Object.values(cart).reduce((sum, qty) => sum + qty, 0)} items in cart
                </Typography>
              </Box>
              <Button
                variant="contained"
                size="small"
                onClick={() => {
                  // Navigate to order page
                  window.location.href = '/order';
                }}
              >
                View Cart
              </Button>
            </Alert>
          </motion.div>
        )}

        {/* Menu Items Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 3,
          }}
        >
          {getFilteredItems().map((item, index) => (
            <ItemCard key={item.id} item={item} index={index} />
          ))}
        </Box>

        {getFilteredItems().length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No items found in this category
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default MenuPage;
