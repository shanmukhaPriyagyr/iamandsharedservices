const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const PhysiotherapyTestList = sequelize.define(
        'PhysiotherapyTestList',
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
            test_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            body_part: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            section: {
                type: DataTypes.STRING,
                allowNull: false,
            },
        },
        {
            tableName: 'physiotherapy_test_list',
            timestamps: true,
        }
    );

    PhysiotherapyTestList.associate = (models) => {
        PhysiotherapyTestList.belongsTo(models.Hospital, {
            foreignKey: 'hospital_id',
            as: 'hospital',
        });
        PhysiotherapyTestList.belongsTo(models.HospitalLocation, {
            foreignKey: 'unit_id',
            as: 'hospitalLocation',
        });
    };
    return PhysiotherapyTestList;
};

























