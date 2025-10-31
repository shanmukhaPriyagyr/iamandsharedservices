const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const PhysiotherapyExerciseList = sequelize.define(
        'PhysiotherapyExerciseList',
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
            treatment_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'physiotherapy_treatment_list',
                    key: 'id',
                },
            },
            treatment_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            exercise_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            description: {
                type: DataTypes.STRING,
                allowNull: true,
            },
        },
        {
            tableName: 'physiotherapy_exercise_list',
            timestamps: true,
        }
    );

    PhysiotherapyExerciseList.associate = (models) => {
        PhysiotherapyExerciseList.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        PhysiotherapyExerciseList.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
        PhysiotherapyExerciseList.belongsTo(models.PhysiotherapyTreatmentList, {
            foreignKey: 'treatment_id',
            as: 'physiotherapytreatmentlist',
        });
    };
    return PhysiotherapyExerciseList;
};













