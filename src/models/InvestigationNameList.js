module.exports = (sequelize, DataTypes) => {
    const InvestigationNameList = sequelize.define(
      'InvestigationNameList',
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          allowNull: false
        },
        investigation_name: {
          type: DataTypes.STRING(255),
          allowNull: false
        },
        investigationId: {
          type: DataTypes.INTEGER,
          references: {
            model: 'investigation_department_list', // references the table
            key: 'id',
          }
        }
      },
      {
        freezeTableName: true,
        tableName: 'investigation_name_list',
        timestamps: true,
      }
    );
  
    InvestigationNameList.associate = (models) => {
      // Ensure the reference to ProcedureDepartmentList is correct
      if (models.InvestigationDepartmentList) {
        InvestigationNameList.belongsTo(models.InvestigationDepartmentList, {
          foreignKey: 'investigationId',
          as: 'investigationDetails',
        });
      } else {
        console.error("InvestigationDepartmentList model is missing!");
      }
    };
  
    return InvestigationNameList;
  };

