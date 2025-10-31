module.exports = (sequelize, DataTypes) => {
    const InvestigationDepartmentList = sequelize.define(
      'InvestigationDepartmentList',
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          allowNull: false
        },
        investigation_department: {
          type: DataTypes.STRING(255),
          allowNull: true
        },
      },
      {
        freezeTableName: true,
        tableName: 'investigation_department_list',
        timestamps: true,
      }
    );
  
    // Define associations
    InvestigationDepartmentList.associate = (models) => {
      InvestigationDepartmentList.hasMany(models.InvestigationNameList, {
        foreignKey: 'investigationId',
        as: 'investigationNameLists',
      });
    };
  
    return InvestigationDepartmentList;
  };  


