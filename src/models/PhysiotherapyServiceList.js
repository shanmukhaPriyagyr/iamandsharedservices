const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const PhysiotherapyServiceList = sequelize.define(
        'PhysiotherapyServiceList',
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
            specialization_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'specialization',
                    key: 'id',
                },
            },
            specialization_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            service_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            description: {
                type: DataTypes.STRING,
                allowNull: true,
            },
        },
        {
            tableName: 'physiotherapy_service_list',
            timestamps: true,
        }
    );

    PhysiotherapyServiceList.associate = (models) => {
        PhysiotherapyServiceList.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        PhysiotherapyServiceList.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
        PhysiotherapyServiceList.belongsTo(models.Specialization, {
            foreignKey: 'specialization_id',
            as: 'specialization',
        });
        PhysiotherapyServiceList.hasMany(models.PhysiotherapyConditionList, {
            foreignKey: 'service_id',
            as: 'physiotherapyconditionlist',
        });
    };
    return PhysiotherapyServiceList;
};













