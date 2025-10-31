const Sequelize = require('sequelize');
const sequelize = require('../../config/database');
const db = {};
// Initialize Sequelize instance
db.sequelize = sequelize;
db.Sequelize = Sequelize;
db.Department = require('./Department')(sequelize, Sequelize.DataTypes);
db.Group = require('./Group')(sequelize, Sequelize.DataTypes);
db.Hospital = require('./Hospital')(sequelize, Sequelize.DataTypes);
db.InventoryControl = require('./InventoryControl')(sequelize, Sequelize.DataTypes);
db.Item = require('./Item')(sequelize, Sequelize.DataTypes);
db.ItemCategory = require('./ItemCategory')(sequelize, Sequelize.DataTypes);
db.ItemSubCategory = require('./ItemSubCategory')(sequelize, Sequelize.DataTypes);
db.Menu = require('./Menu')(sequelize, Sequelize.DataTypes);
db.Module = require('./Module')(sequelize, Sequelize.DataTypes);
db.Role = require('./Role')(sequelize, Sequelize.DataTypes);
db.RolePermission = require('./RolePermission')(sequelize, Sequelize.DataTypes);
db.Screen = require('./Screen')(sequelize, Sequelize.DataTypes);
db.Staff = require('./Staff')(sequelize, Sequelize.DataTypes);
db.StaffDesignation = require('./StaffDesignation')(sequelize, Sequelize.DataTypes);
db.StaffPermission = require('./StaffPermission')(sequelize, Sequelize.DataTypes);
db.StaffRole = require('./StaffRole')(sequelize, Sequelize.DataTypes);
db.Store = require('./Store')(sequelize, Sequelize.DataTypes);
db.StoreType = require('./StoreType')(sequelize, Sequelize.DataTypes);
db.SubMenu = require('./SubMenu')(sequelize, Sequelize.DataTypes);
db.SubModule = require('./SubModule')(sequelize, Sequelize.DataTypes);
db.Unit = require('./Unit')(sequelize, Sequelize.DataTypes);
db.ProcedureDepartmentList = require('./ProcedureDepartmentList')(sequelize, Sequelize.DataTypes);
db.ProcedureNameList = require('./ProcedureNameList')(sequelize, Sequelize.DataTypes);
db.Charges = require('./charges')(sequelize, Sequelize.DataTypes);
db.InvestigationDepartmentList = require('./InvestigationDepartmentList')(sequelize, Sequelize.DataTypes);
db.InvestigationNameList = require('./InvestigationNameList')(sequelize, Sequelize.DataTypes);
db.ChargeCategory = require('./chargeCategory')(sequelize, Sequelize.DataTypes);
db.ChargeSubCategory = require('./ChargeSubCategory')(sequelize, Sequelize.DataTypes);
db.TPAList = require('./TPAList')(sequelize, Sequelize.DataTypes);

db.Specialization = require('./Specialization')(sequelize, Sequelize.DataTypes);
db.HospitalLocation = require('./HospitalLocation')(sequelize, Sequelize.DataTypes);

db.LeaveList = require('./LeaveList')(sequelize, Sequelize.DataTypes);
db.RosterList = require('./RosterList')(sequelize, Sequelize.DataTypes);

db.AttendanceList = require('./AttendanceList')(sequelize, Sequelize.DataTypes);
db.HolidayList = require('./HolidayList')(sequelize, Sequelize.DataTypes);


db.LeaveMaster = require('./LeaveMaster')(sequelize, Sequelize.DataTypes);
db.ShiftMaster = require('./ShiftMaster')(sequelize, Sequelize.DataTypes);
db.Packages = require('./Packages')(sequelize, Sequelize.DataTypes);
db.PackageTotalBalance = require('./PackageTotalBalance')(sequelize, Sequelize.DataTypes);
db.SubDepartment = require('./SubDepartment')(sequelize, Sequelize.DataTypes);
db.Modality = require('./Modality')(sequelize, Sequelize.DataTypes);
db.RadiologyServiceList = require('./RadiologyServiceList')(sequelize, Sequelize.DataTypes);



db.RadiologyServiceScheduling = require('./RadiologyServiceScheduling')(sequelize, Sequelize.DataTypes);
db.ModalityServiceScheduling = require('./ModalityServiceScheduling')(sequelize, Sequelize.DataTypes);

db.ModaServMapping = require('./ModaServMapping')(sequelize, Sequelize.DataTypes);
db.AdvanceMaster = require('./AdvanceMaster')(sequelize, Sequelize.DataTypes);




db.LaboratoryInvestigationList = require('./LaboratoryInvestigationList')(sequelize, Sequelize.DataTypes);
db.LaboratoryTestList = require('./LaboratoryTestList')(sequelize, Sequelize.DataTypes);


db.LaboratoryTestParametersList = require('./LaboratoryTestParametersList')(sequelize, Sequelize.DataTypes);




db.RadiologyResultTemplate = require('./RadiologyResultTemplate')(sequelize, Sequelize.DataTypes);

db.DepartmentRole = require('./DepartmentRole')(sequelize, Sequelize.DataTypes);


db.TemplateList = require('./TemplateList')(sequelize, Sequelize.DataTypes);


db.TemplateListItems = require('./TemplateListItems')(sequelize, Sequelize.DataTypes);
db.PackageInstallmentMaster = require('./PackageInstallmentMaster')(sequelize, Sequelize.DataTypes);
db.PhysiotherapyServiceList = require('./PhysiotherapyServiceList')(sequelize, Sequelize.DataTypes);










db.PhysiotherapyConditionList = require('./PhysiotherapyConditionList')(sequelize, Sequelize.DataTypes);






db.PhysiotherapyTreatmentList = require('./PhysiotherapyTreatmentList')(sequelize, Sequelize.DataTypes);
db.PhysiotherapyExerciseList = require('./PhysiotherapyExerciseList')(sequelize, Sequelize.DataTypes);
db.PhysiotherapyTestList = require('./PhysiotherapyTestList')(sequelize, Sequelize.DataTypes);


db.PhysiotherapyTemplateList = require('./PhysiotherapyTemplateList')(sequelize, Sequelize.DataTypes);



db.VcAppointment = require('./VcAppointment')(sequelize, Sequelize.DataTypes);
db.PatientInfectionList = require('./PatientInfectionList')(sequelize, Sequelize.DataTypes);
db.StaffInfectionList = require('./StaffInfectionList')(sequelize, Sequelize.DataTypes);
// Import models dynamically
const models = [
  'Department',
  'Group',
  'Hospital',
  // 'InventoryControl',
  // 'Item',
  // 'ItemCategory',
  // 'ItemSubCategory',
  'Menu',
  'Module',
  'Role',
  'RolePermission',
  'Screen',
  'Staff',
  'StaffDesignation',
  'StaffPermission',
  'StaffRole',
  'Store',
  'StoreType',
  'SubMenu',
  'SubModule',
  'Unit',
  'ProcedureDepartmentList',
  'ProcedureNameList',
  'Charges',
  "InvestigationDepartmentList",
  "InvestigationNameList",
  "ChargeCategory",
  "ChargeSubCategory",
  "TPAList",
  "Specialization",
  "HospitalLocation",
  "LeaveList",
  "RosterList",
  "AttendanceList",
  "HolidayList",
  "LeaveMaster",
  "ShiftMaster",
  'Packages',
  'PackageTotalBalance',
  'SubDepartment',
  'Modality',
  'RadiologyServiceList',
  'RadiologyServiceScheduling',
  'ModalityServiceScheduling',
  'ModaServMapping',
  'AdvanceMaster',
  'LaboratoryInvestigationList',
  'LaboratoryTestList',
  'LaboratoryTestParametersList',
  'RadiologyResultTemplate',
  'TemplateList',
  'TemplateListItems',
  'PackageInstallmentMaster',
  'PhysiotherapyServiceList',
  'PhysiotherapyConditionList',
  'PhysiotherapyTreatmentList',
  'PhysiotherapyExerciseList',
  'PhysiotherapyTestList',
  'PhysiotherapyTemplateList',
  'VcAppointment',
  'PatientInfectionList',
  'StaffInfectionList',
];

models.forEach((modelName) => {
  db[modelName] = require(`./${modelName}`)(sequelize, Sequelize.DataTypes);
});


Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db); // Call the `associate` method if it exists
  }
});



db.syncDatabase = async (options = { force: false, alter: true }) => {
  try {
    console.log('Synchronizing database...');
    await db.sequelize.sync(options); // Using `alter: true` ensures only modifications occur
    console.log('Database synchronized successfully!');
  } catch (error) {
    console.error('Failed to synchronize database:', error);
  }
};

// Direct execution for development/testing
if (require.main === module) {
  (async () => {
    try {
      console.log('Direct execution: synchronizing database...');
      await db.syncDatabase({ force: false, alter: true }); // Avoid `force` in production to preserve data
    } catch (error) {
      console.error('Error during direct execution database sync:', error.message);
    }
  })();
}

module.exports = db;