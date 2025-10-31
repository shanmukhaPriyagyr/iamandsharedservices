const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const PackageListItems = sequelize.define(

        'PackageListItems', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        hospital_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        unit_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        package_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        department_name: {
            type: DataTypes.STRING,
            allowNull: false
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
        // service_code: {
        //     type: DataTypes.STRING,
        //     allowNull: false
        // },
        // service_name: {
        //     type: DataTypes.STRING,
        //     allowNull: false
        // },
        // test_name: {
        //     type: DataTypes.STRING,
        //     allowNull: true
        // },
        qty: {
            type: DataTypes.STRING,
            allowNull: true
        },
        unit: {
            type: DataTypes.STRING,
            allowNull: true
        },
        standard_charges: {
            type: DataTypes.STRING,
            allowNull: false
        },
        total_gst: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        discount: {
            type: DataTypes.STRING,
            allowNull: true
        },
        price: {
            type: DataTypes.STRING,
            allowNull: false
        },
        // tax_name: {
        //     type: DataTypes.STRING,
        //     allowNull: true
        // },
        // tax_charges: {
        //     type: DataTypes.STRING,
        //     allowNull: true
        // },
        // final_amt: {
        //     type: DataTypes.INTEGER,
        //     allowNull: true
        // },
        // tax_id: {
        //     type: DataTypes.INTEGER,
        //     allowNull: true,
        //     references: {
        //         model: Taxes,
        //         key: 'id'
        //     }
        // }
    }, {
        tableName: 'packages_list_items',
        timestamps: true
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


    return PackageListItems;
}