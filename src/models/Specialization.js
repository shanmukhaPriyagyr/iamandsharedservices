const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Specialization = sequelize.define(
        'Specialization',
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
                    model: 'hospitals', // Referencing table name
                    key: 'id',
                },
            },
            unit_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'hospital_locations', // Referencing the HospitalLocation table
                    key: 'id',
                },
            },
            specialization_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            description: { //
                type: DataTypes.STRING,
                allowNull: true,
            },
            is_active: {
                type: DataTypes.BOOLEAN,
                // defaultValue: true,
                allowNull: false,
            },
        },
        {
            tableName: 'specialization',
            timestamps: true,
        }
    );

    Specialization.associate = (models) => {
        Specialization.hasMany(models.Staff, {
          foreignKey: 'specialization_id',
          as: 'staff',
        });
        Specialization.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        Specialization.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
        Specialization.hasMany(models.RosterList, {
            foreignKey: 'specialization_id',
            as: 'rosterlist',
        });

        Specialization.hasMany(models.LeaveMaster, {
            foreignKey: 'specialization_id',
            as: 'leavemaster',
        });
        Specialization.hasMany(models.ShiftMaster, {
            foreignKey: 'specialization_id',
            as: 'shiftmaster',
        });
        Specialization.hasMany(models.PhysiotherapyServiceList, {
            foreignKey: 'specialization_id',
            as: 'physiotherapyservicelist',
        });
    };
    return Specialization;
};


