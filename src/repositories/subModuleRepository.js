const db = require('../models'); 
const SubModule = db.SubModule;
const Module = db.Module;


const createSubModule = async (subModulesData) => {
  // Transform and validate each submodule
  const transformedSubModulesData = await Promise.all(
    subModulesData.map(async (data) => {
      const { module_id, name } = data;

      // Validate the module for each submodule
      const module = await Module.findByPk(module_id);
      if (!module) throw new Error(`Invalid module ID: ${module_id}`);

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

  // Bulk create submodules
  return await SubModule.bulkCreate(transformedSubModulesData, { validate: true });
};
  

const getSubModules = async () => {
  return await SubModule.findAll({ include: [{ model: Module, as: 'module' }] });
};

const updateSubModule = async (id, data) => {
  const subModule = await SubModule.findByPk(id);
  if (!subModule) throw new Error('SubModule not found');
  return await subModule.update(data);
};

const deleteSubModule = async (id) => {
  const subModule = await SubModule.findByPk(id);
  if (!subModule) throw new Error('SubModule not found');
  return await subModule.destroy();
};

const findById = async (id) => {
  return await SubModule.findByPk(id, { include: [{ model: Module, as: 'module' }] });
};

module.exports = { createSubModule, getSubModules, updateSubModule, deleteSubModule, findById };
