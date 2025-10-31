const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const PatientInfectionList = sequelize.define(
        'PatientInfectionList',
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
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
            patient_id: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            patient_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            case_id: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            infection_type: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            incident_details: {
                type: DataTypes.JSON,
                allowNull: true,
            },
            prophylactic_medications: {
                type: DataTypes.JSON,
                allowNull: true,
            },
            progress_notes: {
                type: DataTypes.JSON,
                allowNull: true,
            },
            reported_by_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            reported_by_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            status: {
                type: DataTypes.STRING,
                allowNull: true,
            },
        },
        {
            tableName: 'patient_infection_list',
            timestamps: true,
        }
    );

    PatientInfectionList.associate = (models) => {
        PatientInfectionList.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        PatientInfectionList.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
    };
    return PatientInfectionList;
};

