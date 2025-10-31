const db = require('../models'); 
const Menu = db.Menu;
const Module = db.Module;
const SubModule = db.SubModule;
const Screen = db.Screen;

const createMenu = async (menusData) => {
  // Transform, validate, and generate slug for each menu
  const transformedMenusData = await Promise.all(
    menusData.map(async (data) => {
      const { module_id, submodule_id, screen_id, name } = data;

      // Validate module_id if provided
      if (module_id) {
        const module = await Module.findByPk(module_id);
        if (!module) throw new Error(`Invalid module ID: ${module_id}`);
      }

      // Validate submodule_id if provided
      if (submodule_id) {
        const subModule = await SubModule.findByPk(submodule_id);
        if (!subModule) throw new Error(`Invalid submodule ID: ${submodule_id}`);
      }

      // Validate screen_id
      const screen = await Screen.findByPk(screen_id);
      if (!screen) throw new Error(`Invalid screen ID: ${screen_id}`);

      // Transform the name into a slug
      return {
        ...data,
        slug: name
          .toLowerCase()
          .replace(/\s+/g, '_') // Replace spaces with underscores
          .replace(/[^\w_]/g, ''), // Remove special characters
      };
    })
  );

  // Bulk create menus
  return await Menu.bulkCreate(transformedMenusData, { validate: true });
};


const getMenus = async () => {
  return await Menu.findAll({
    include: [
      { model: Module, as: 'module' },
      { model: SubModule, as: 'subModule' },
      { model: Screen, as: 'screen' },
    ],
  });
};

const updateMenu = async (id, data) => {
  const menu = await Menu.findByPk(id);
  if (!menu) throw new Error('Menu not found');
  return await menu.update(data);
};

const deleteMenu = async (id) => {
  const menu = await Menu.findByPk(id);
  if (!menu) throw new Error('Menu not found');
  return await menu.destroy();
};

const findById = async (id) => {
  return await Menu.findByPk(id, {
    include: [
      { model: Module, as: 'module' },
      { model: SubModule, as: 'subModule' },
      { model: Screen, as: 'screen' },
    ],
  });
};

module.exports = { createMenu, getMenus, updateMenu, deleteMenu, findById };
