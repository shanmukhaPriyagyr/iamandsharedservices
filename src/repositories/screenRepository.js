const db = require('../models'); 
const Screen = db.Screen;
const SubModule = db.SubModule;

const createScreen = async (screensData) => {
  // Transform, validate, and generate slug for each screen
  const transformedScreensData = await Promise.all(
    screensData.map(async (data) => {
      const { submodule_id, name } = data;

      // Validate the submodule for each screen
      const subModule = await SubModule.findByPk(submodule_id);
      if (!subModule) throw new Error(`Invalid submodule ID: ${submodule_id}`);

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

  // Bulk create screens
  return await Screen.bulkCreate(transformedScreensData, { validate: true });
};


const getScreens = async () => {
  return await Screen.findAll({ include: [{ model: SubModule, as: 'submodule' }] });
};

const updateScreen = async (id, data) => {
  const screen = await Screen.findByPk(id);
  if (!screen) throw new Error('Screen not found');
  return await screen.update(data);
};

const deleteScreen = async (id) => {
  const screen = await Screen.findByPk(id);
  if (!screen) throw new Error('Screen not found');
  return await screen.destroy();
};

const findById = async (id) => {
  return await Screen.findByPk(id, { include: [{ model: SubModule, as: 'submodule' }] });
};

module.exports = { createScreen, getScreens, updateScreen, deleteScreen, findById };
