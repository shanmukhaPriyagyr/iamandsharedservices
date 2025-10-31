const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const PhysiotherapyTemplateList = sequelize.define(
        'PhysiotherapyTemplateList',
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            hospital_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                // references: {
                //     model: 'hospitals',
                //     key: 'id',
                // },
            },
            unit_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                // references: {
                //     model: 'hospital_locations',
                //     key: 'id',
                // },
            },
            department_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                // references: {
                //     model: 'departments',
                //     key: 'id',
                // },
            },
            department_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            service_type: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            service_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            service_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            gender: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            title: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            format: {
                type: DataTypes.STRING,
                allowNull: true,
            },
        },
        {
            tableName: 'physiotherapy_template_list',
            timestamps: true,
        }
    );

    // PhysiotherapyServiceList.associate = (models) => {
    //     PhysiotherapyServiceList.belongsTo(models.Hospital, {
    //         foreignKey: 'hospital_id',
    //         as: 'hospital',
    //     });
    //     PhysiotherapyServiceList.belongsTo(models.HospitalLocation, {
    //         foreignKey: 'unit_id',
    //         as: 'hospitalLocation',
    //     });
    //     PhysiotherapyServiceList.belongsTo(models.Specialization, {
    //         foreignKey: 'specialization_id',
    //         as: 'specialization',
    //     });
    //     PhysiotherapyServiceList.hasMany(models.PhysiotherapyConditionList, {
    //         foreignKey: 'service_id',
    //         as: 'physiotherapyconditionlist',
    //     });
    // };
    return PhysiotherapyTemplateList;
};
















