const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Group = sequelize.define(
    'Group',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      address: {
        type: DataTypes.TEXT,
      },
      contact_info: {
        type: DataTypes.JSON, // Compatible with both MySQL and PostgreSQL
      },
    },
    {
      tableName: 'groups',
      timestamps: true, // Automatically adds createdAt and updatedAt
    }
  );

  Group.associate = (models) => {
    Group.hasMany(models.Hospital, {
      foreignKey: 'group_id',
      as: 'hospitals',
    });
  };

  return Group;
};
