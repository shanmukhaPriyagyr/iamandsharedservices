const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const LaboratoryTestParametersList = sequelize.define(
        'LaboratoryTestParametersList',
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
            test_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'laboratory_test_list',
                    key: 'id',
                },
            },
            test_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            parameter_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            min_value: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            max_value: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            unit: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            min_critical: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            max_critical: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            single_value: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            range_interpretiation: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            gender: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            age_from: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            age_to: {
                type: DataTypes.STRING,
                allowNull: false,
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
            tableName: 'laboratory_test_parameters_list',
            timestamps: true,
        }
    );

    LaboratoryTestParametersList.associate = (models) => {
        LaboratoryTestParametersList.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        LaboratoryTestParametersList.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
        LaboratoryTestParametersList.belongsTo(models.Department, {
            foreignKey: 'department_id',
            as: 'departments',
        });
        LaboratoryTestParametersList.belongsTo(models.SubDepartment, {
            foreignKey: 'sub_department_id',
            as: 'subdepartment',
        });
        LaboratoryTestParametersList.belongsTo(models.LaboratoryInvestigationList, {
            foreignKey: 'investigation_id',
            as: 'laboratoryinvestigationlist',
        });
        LaboratoryTestParametersList.belongsTo(models.LaboratoryTestList, {
            foreignKey: 'test_id',
            as: 'laboratorytestlist',
        });
    };
    return LaboratoryTestParametersList;
};






