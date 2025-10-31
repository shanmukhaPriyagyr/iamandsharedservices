const db = require('../models'); 
const SubMenu = db.SubMenu;
const Menu = db.Menu;

const createSubMenu = async (subMenusData) => {
  // Transform, validate, and generate slug for each submenu
  const transformedSubMenusData = await Promise.all(
    subMenusData.map(async (data) => {
      const { menu_id, name } = data;

      // Validate menu_id
      const menu = await Menu.findByPk(menu_id);
      if (!menu) throw new Error(`Invalid menu ID: ${menu_id}`);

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

  // Bulk create submenus
  return await SubMenu.bulkCreate(transformedSubMenusData, { validate: true });
};


const getSubMenus = async () => {
  return await SubMenu.findAll({ include: [{ model: Menu, as: 'menus' }] });
};

const updateSubMenu = async (id, data) => {
  const subMenu = await SubMenu.findByPk(id);
  if (!subMenu) throw new Error('SubMenu not found');
  return await subMenu.update(data);
};

const deleteSubMenu = async (id) => {
  const subMenu = await SubMenu.findByPk(id);
  if (!subMenu) throw new Error('SubMenu not found');
  return await subMenu.destroy();
};

const findById = async (id) => {
  return await SubMenu.findByPk(id, { include: [{ model: Menu, as: 'menu' }] });
};

module.exports = { createSubMenu, getSubMenus, updateSubMenu, deleteSubMenu, findById };
