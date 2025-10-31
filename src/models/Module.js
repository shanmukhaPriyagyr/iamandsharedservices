module.exports = (sequelize, DataTypes) => {
  const Module = sequelize.define(
    'Module',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      hospital_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'hospitals', // Referencing table name for compatibility
          key: 'id',
        },
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      slug: {
        type: DataTypes.STRING,
        unique: true,
      },
      description: {
        type: DataTypes.TEXT,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: 'modules',
      timestamps: true, // Adds createdAt and updatedAt columns
      hooks: {
        beforeCreate: (module) => {
          if (module.name) {
            module.slug = module.name
              .toLowerCase()
              .replace(/\s+/g, '_') // Replace spaces with underscores
              .replace(/[^\w_]/g, ''); // Remove special characters
          }
        },
        beforeUpdate: (module) => {
          if (module.changed('name')) {
            module.slug = module.name
              .toLowerCase()
              .replace(/\s+/g, '_') // Replace spaces with underscores
              .replace(/[^\w_]/g, ''); // Remove special characters
          }
        },
      },
      indexes: [
        {
          unique: true,
          fields: ['slug'], // Ensure the `slug` remains globally unique
          name: 'unique_slug_index',
        },
      ],
    }
  );

  Module.associate = (models) => {
    Module.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    Module.hasMany(models.SubModule, {
      foreignKey: 'module_id',
      as: 'subModules',
    });
    Module.hasMany(models.RolePermission, {
      foreignKey: 'entityId',
      constraints: false,
      as: 'rolePermissions',
    });
  };

  return Module;
};
