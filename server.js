const express = require('express');
const cors = require('cors');
const db = require('./config/database'); // Import the database connection

// Import route files
const rolesRoutes = require('./src/routes/rolesRoutes');
const staffRoutes = require('./src/routes/staffRoutes');
const staffDesignationRoutes = require('./src/routes/staffDesignationRoutes');
const staffRolesRoutes = require('./src/routes/staffRolesRoutes');
const groupRoutes = require('./src/routes/groupRoutes');
const hospitalRoutes = require('./src/routes/hospitalRoutes');
const departmentRoutes = require('./src/routes/departmentRoutes');
const unitRoutes = require('./src/routes/unitRoutes');
const storeRoutes = require('./src/routes/storeRoutes');
const storeTypeRoutes = require('./src/routes/storeTypeRoutes');
const itemCategoryRoutes = require('./src/routes/itemCategoryRoutes');
const itemSubCategoryRoutes = require('./src/routes/itemSubCategoryRoutes');
const inventoryControlRoutes = require('./src/routes/inventoryControlRoutes');
const itemRoutes = require('./src/routes/itemRoutes');
const moduleRoutes = require('./src/routes/moduleRoutes');
const subModuleRoutes = require('./src/routes/subModuleRoutes');
const screenRoutes = require('./src/routes/screenRoutes');
const menuRoutes = require('./src/routes/menuRoutes');
const subMenuRoutes = require('./src/routes/subMenuRoutes');
const rolePermissionRoutes = require('./src/routes/rolePermissionRoutes');
const staffPermissionRoutes = require('./src/routes/staffPermissionRoutes');
const authRoutes = require('./src/routes/authRoutes');
const authenticateJWT = require('./src/middlewares/authenticateJWT');

const procedureRoutes = require('./src/routes/procedureRoutes');
const billingRoutes = require('./src/routes/billingRoutes');
const specializationRoutes = require('./src/routes/specializationRoutes');

const subDepartmentRoutes = require('./src/routes/subDepartmentRoutes');
const modalityRoutes = require('./src/routes/modalityRoutes');
const radiologyServiceRoutes = require('./src/routes/radiologyServiceRoutes');

const hospitalLocationRoute = require('./src/routes/hospitalLocationRoute');

const templateRoutes = require('./src/routes/templateRoutes');
// Import middlewares

const errorHandler = require('./src/middlewares/errorHandler');
const laboratoryRoutes = require('./src/routes/laboratoryRoutes');



const PhysiotherapyRoutes = require('./src/routes/PhysiotherapyRoutes');




const infectionRoutes = require('./src/routes/infectionRoutes');

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Auth Routes
app.use('/auth', authRoutes);

// Protected Route Example
app.get('/profile', authenticateJWT, (req, res) => {
    res.json({ message: 'This is a protected route', user: req.user });
});

// API routes
app.use('/api', rolesRoutes);
app.use('/api', staffRoutes);
app.use('/api', staffDesignationRoutes);
app.use('/api', staffRolesRoutes);
app.use('/groups', groupRoutes);
app.use('/hospitals', hospitalRoutes);
app.use('/api', departmentRoutes);
app.use('/units', unitRoutes);
app.use('/stores', storeRoutes);
app.use('/store-types', storeTypeRoutes);
app.use('/item-categories', itemCategoryRoutes);
app.use('/item-subcategories', itemSubCategoryRoutes);
app.use('/inventory-controls', inventoryControlRoutes);
app.use('/items', itemRoutes);
app.use('/api/modules', authenticateJWT, moduleRoutes);
app.use('/api/submodules', authenticateJWT, subModuleRoutes);
app.use('/api/screens', authenticateJWT, screenRoutes);
app.use('/api/menus', authenticateJWT, menuRoutes);
app.use('/api/submenus', authenticateJWT, subMenuRoutes);
app.use('/api/role-permission', authenticateJWT, rolePermissionRoutes);
app.use('/api/staff-permission', authenticateJWT, staffPermissionRoutes);

app.use('/api/hospital-location', hospitalLocationRoute);



app.use('/api', procedureRoutes);
app.use('/api', billingRoutes);

app.use('/api', specializationRoutes);


app.use('/api', subDepartmentRoutes);
app.use('/api', modalityRoutes);
app.use('/api', radiologyServiceRoutes);

app.use('/api', laboratoryRoutes);
app.use('/api', templateRoutes);
app.use('/api', PhysiotherapyRoutes);
app.use('/api', infectionRoutes);
// Root route
app.get('/', (req, res) => {
  return res.status(200).send('Welcome to IAM and Shared Services Backend server');
});

// Error handling middleware
app.use(errorHandler);

// Custom error handling for unexpected errors
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong', error: err.message });
});

// Test the database connection
db.authenticate()
  .then(() => console.log('Database connected...'))
  .catch((err) => console.log('Error connecting to the database:', err));

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});










