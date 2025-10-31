const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const SubMenu = sequelize.define(
    'SubMenu',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      menu_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'menus', // Referencing the table name directly to avoid circular dependencies
          key: 'id',
        },
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      slug: {
        type: DataTypes.STRING,
      },
      path: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: 'submenus',
      timestamps: true, // Automatically adds createdAt and updatedAt columns
      indexes: [
        {
          unique: true,
          fields: ['menu_id', 'slug'], // Composite unique constraint
        },
      ],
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
    }
  );

  // Define associations in an `associate` method
  SubMenu.associate = (models) => {
    SubMenu.belongsTo(models.Menu, {
      foreignKey: 'menu_id',
      as: 'menus',
    });
    SubMenu.hasMany(models.RolePermission, { 
      foreignKey: 'entityId', 
      constraints: false,
      as: 'rolePermissions' 
    });
  };

  return SubMenu;
};
