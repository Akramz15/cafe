import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Navbar } from './components';
import { AdminLayout } from './components';
import { 
  HomePage, 
  MenuPage, 
  ReservationPage, 
  OrderPage, 
  AdminLogin, 
  AdminDashboard, 
  // AdminMenuManagement 
} from './pages';
import './App.css';

// Create a modern cafe theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#8B4513', // Coffee brown
      light: '#D2691E',
      dark: '#5D2F0F',
    },
    secondary: {
      main: '#F5DEB3', // Wheat color
      light: '#FFF8DC',
      dark: '#DEB887',
    },
    background: {
      default: '#FEFEFE',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2C1810',
      secondary: '#5D4037',
    },
  },
  typography: {
    fontFamily: '"Playfair Display", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '3.5rem',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2.5rem',
    },
    h3: {
      fontWeight: 600,
      fontSize: '2rem',
    },
    body1: {
      fontSize: '1.1rem',
      lineHeight: 1.6,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 25,
          padding: '12px 24px',
          fontSize: '1rem',
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          borderRadius: 16,
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <div className="App">
              <Navbar />
              <HomePage />
            </div>
          } />
          <Route path="/menu" element={
            <div className="App">
              <Navbar />
              <MenuPage />
            </div>
          } />
          <Route path="/reservation" element={
            <div className="App">
              <Navbar />
              <ReservationPage />
            </div>
          } />
          <Route path="/order" element={
            <div className="App">
              <Navbar />
              <OrderPage />
            </div>
          } />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          } />
          <Route path="/admin/menu" element={
            <AdminLayout>
              <div>Menu Management (Coming Soon)</div>
            </AdminLayout>
          } />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
