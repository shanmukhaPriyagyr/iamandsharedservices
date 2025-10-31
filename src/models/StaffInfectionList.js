const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const StaffInfectionList = sequelize.define(
        'StaffInfectionList',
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
            staff_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'staffs',
                    key: 'id',
                },
            },
            staff_name: {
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
            exposure_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            prophylaxis_given: {
                type: DataTypes.BOOLEAN,
                defaultValue: true
            },
            prophylaxis_details: {
                type: DataTypes.JSON,
                allowNull: true
            },
            follow_up_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            reported_by_id: {
                type: DataTypes.INTEGER,
                allowNull: true,
            },
            reported_by_name: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            status: {
                type: DataTypes.STRING,
                allowNull: true,
            },
        },
        {
            tableName: 'staff_infection_list',
            timestamps: true,
        }
    );

    StaffInfectionList.associate = (models) => {
        StaffInfectionList.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        StaffInfectionList.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
        StaffInfectionList.belongsTo(models.Staff, {
            foreignKey: 'staff_id',
            as: 'staff',
        });
    };
    return StaffInfectionList;
};


































