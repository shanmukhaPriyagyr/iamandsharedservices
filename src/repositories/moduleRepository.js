const db = require('../models');
const { Module, SubModule, Screen, Menu, SubMenu, Hospital } = db;

// Bulk create modules
const createModule = async (modulesData) => {
  const transformedModulesData = modulesData.map((module) => ({
    ...module,
    slug: module.name
      .toLowerCase()
      .replace(/\s+/g, '_') // Replace spaces with underscores
      .replace(/[^\w_]/g, ''), // Remove special characters
  }));
  return await Module.bulkCreate(transformedModulesData, { validate: true });
};


const getModules = async () => {
  return await Module.findAll({
    include: [
      {
        model: Hospital,
        as: 'hospital',
      },
    ],
  });
};

// Get entire menus structure
const getEntireMenus = async () => {
  return await Module.findAll({
    include: [
      {
        model: SubModule,
        as: 'subModules',
        include: [
          {
            model: Screen,
            as: 'screens',
            include: [
              {
                model: Menu,
                as: 'menus',
                include: [
                  {
                    model: SubMenu,
                    as: 'subMenus',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  });
};

// Update a single module
const updateModule = async (id, data) => {
  const module = await Module.findByPk(id);
  if (!module) throw new Error('Module not found');
  return await module.update(data);
};

// Delete a single module
const deleteModule = async (id) => {
  const module = await Module.findByPk(id);
  if (!module) throw new Error('Module not found');
  return await module.destroy();
};

// Find module by ID
const findById = async (id) => {
  return await Module.findByPk(id, {
    include: [
      {
        model: Hospital,
        as: 'hospital',
      },
    ],
  });
};

module.exports = {
  createModule,
  updateModule,
  getModules,
  updateModule,
  deleteModule,
  findById,
  getEntireMenus,
};
