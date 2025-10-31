const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const PhysiotherapyConditionList = sequelize.define(
        'PhysiotherapyConditionList',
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
            service_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'physiotherapy_service_list',
                    key: 'id',
                },
            },
            service_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            condition_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            condition_type: {
                type: DataTypes.STRING,
                allowNull: true,
            },
        },
        {
            tableName: 'physiotherapy_condition_list',
            timestamps: true,
        }
    );

    PhysiotherapyConditionList.associate = (models) => {
        PhysiotherapyConditionList.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        PhysiotherapyConditionList.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
        PhysiotherapyConditionList.belongsTo(models.PhysiotherapyServiceList, {
            foreignKey: 'service_id',
            as: 'physiotherapyservicelist',
        });
        PhysiotherapyConditionList.hasMany(models.PhysiotherapyTreatmentList, {
            foreignKey: 'condition_id',
            as: 'physiotherapytreatmentlist',
        });
    };
    return PhysiotherapyConditionList;
};









