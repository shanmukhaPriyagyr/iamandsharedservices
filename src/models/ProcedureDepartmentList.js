module.exports = (sequelize, DataTypes) => {
    const ProcedureDepartmentList = sequelize.define(
      'ProcedureDepartmentList',
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          allowNull: false
        },
        procedure_department: {
          type: DataTypes.STRING(255),
          allowNull: true
        },
      },
      {
        freezeTableName: true,
        tableName: 'procedure_department_list',
        timestamps: true,
      }
    );
  
    // Define associations
    ProcedureDepartmentList.associate = (models) => {
      ProcedureDepartmentList.hasMany(models.ProcedureNameList, {
        foreignKey: 'departmentId',
        as: 'procedureNameLists',
      });
    };
  
    return ProcedureDepartmentList;
  };  


