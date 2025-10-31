module.exports = (sequelize, DataTypes) => {
    const Charges = sequelize.define(

        'Charges', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        hospital_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        unit_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        charge_code: {
            type: DataTypes.STRING,
            allowNull: false
        },
        charge_type: {
            type: DataTypes.STRING,
            allowNull: false
        },
        charge_category: {
            type: DataTypes.STRING,
            allowNull: false
        },
        unit: {
            type: DataTypes.STRING,
            allowNull: true
        },
        standard_charges: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        cgst: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        sgst: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        total_gst: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        // tax_id: {
        //     type: DataTypes.INTEGER,
        //     allowNull: true,
        //     references: {
        //         model: Taxes,
        //         key: 'id'
        //     }
        // }
    }, {
        tableName: 'charges',
        timestamps: false
    });
    // Charges.associate = (models) => {
    //     // Ensure the reference to ProcedureDepartmentList is correct
    //     if (models.Charges) {
    //         Charges.belongsTo(models.ProcedureNameList, {
    //         foreignKey: 'procedure_id',
    //         as: 'procedureDetails',
    //       });
    //     } else {
    //       console.error("ProcedureList model is missing!");
    //     }
    //   };


    return Charges;
}


