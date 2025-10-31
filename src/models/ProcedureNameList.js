module.exports = (sequelize, DataTypes) => {
    const ProcedureNameList = sequelize.define(
      'ProcedureNameList',
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          allowNull: false
        },
        procedure_name: {
          type: DataTypes.STRING(255),
          allowNull: false
        },
        departmentId: {
          type: DataTypes.INTEGER,
          references: {
            model: 'procedure_department_list', // references the table
            key: 'id',
          }
        }
      },
      {
        freezeTableName: true,
        tableName: 'procedure_name_list',
        timestamps: true,
      }
    );
  
    ProcedureNameList.associate = (models) => {
      // Ensure the reference to ProcedureDepartmentList is correct
      if (models.ProcedureDepartmentList) {
        ProcedureNameList.belongsTo(models.ProcedureDepartmentList, {
          foreignKey: 'departmentId',
          as: 'departmentDetails',
        });
      } else {
        console.error("ProcedureDepartmentList model is missing!");
      }
    };
  
    return ProcedureNameList;
  };

