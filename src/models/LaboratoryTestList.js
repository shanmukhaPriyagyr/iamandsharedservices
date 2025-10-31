const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const LaboratoryTestList = sequelize.define(
        'LaboratoryTestList',
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            hospital_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'hospitals',
                    key: 'id',
                },
            },
            unit_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'hospital_locations',
                    key: 'id',
                },
            },
            department_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'departments',
                    key: 'id',
                },
            },
            department_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            sub_department_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'sub_department',
                    key: 'id',
                },
            },
            sub_department_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            investigation_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'laboratory_investigation_list',
                    key: 'id',
                },
            },
            investigation_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            test_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            investigation_code: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            turn_around_time: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            status: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            is_active: {
                type: DataTypes.BOOLEAN,
                // defaultValue: true,
                allowNull: true,
            },
        },
        {
            tableName: 'laboratory_test_list',
            timestamps: true,
        }
    );

    LaboratoryTestList.associate = (models) => {
        LaboratoryTestList.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        LaboratoryTestList.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
        LaboratoryTestList.belongsTo(models.Department, {
            foreignKey: 'department_id',
            as: 'departments',
        });
        LaboratoryTestList.belongsTo(models.SubDepartment, {
            foreignKey: 'sub_department_id',
            as: 'subdepartment',
        });
        LaboratoryTestList.belongsTo(models.LaboratoryInvestigationList, {
            foreignKey: 'investigation_id',
            as: 'laboratoryinvestigationlist',
        });
    };
    return LaboratoryTestList;
};

























