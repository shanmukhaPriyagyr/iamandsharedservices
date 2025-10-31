const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const PhysiotherapyTreatmentList = sequelize.define(
        'PhysiotherapyTreatmentList',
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
            condition_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'physiotherapy_condition_list',
                    key: 'id',
                },
            },
            condition_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            treatment_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            description: {
                type: DataTypes.STRING,
                allowNull: true,
            },
        },
        {
            tableName: 'physiotherapy_treatment_list',
            timestamps: true,
        }
    );

    PhysiotherapyTreatmentList.associate = (models) => {
        PhysiotherapyTreatmentList.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        PhysiotherapyTreatmentList.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
        PhysiotherapyTreatmentList.belongsTo(models.PhysiotherapyConditionList, {
            foreignKey: 'condition_id',
            as: 'physiotherapyconditionlist',
        });
        PhysiotherapyTreatmentList.hasMany(models.PhysiotherapyTreatmentList, {
            foreignKey: 'treatment_id',
            as: 'physiotherapytreatmentlist',
        });
    };
    return PhysiotherapyTreatmentList;
};









