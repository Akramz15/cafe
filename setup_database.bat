@echo off
echo ========================================
echo    Cafe Management Database Setup
echo ========================================
echo.
echo Setting up database tables and sample data...
echo.

REM Change to the backend database directory
cd /d "%~dp0backend\database"

REM Run the complete database setup
mysql -u root -p caffe < complete_setup.sql

echo.
echo ========================================
echo    Database Setup Complete!
echo ========================================
echo.
echo The following has been created:
echo - Tables: menus, orders, order_items, reservations
echo - Sample data for all tables
echo.
echo You can now start your backend server!
echo.
pause
