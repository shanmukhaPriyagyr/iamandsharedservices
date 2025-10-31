const db = require('../models'); 
const Item = db.Item;
const ItemCategory = db.ItemCategory;
const ItemSubCategory = db.ItemSubCategory;

const createItem = async (data) => {
  return await Item.create(data);
};

const getItems = async () => {
  return await Item.findAll({
    include: [
      { model: ItemCategory, as: 'category' },
      { model: ItemSubCategory, as: 'subcategory' }
    ]
  });
};

const getItemById = async (id) => {
  return await Item.findByPk(id, {
    include: [
      { model: ItemCategory, as: 'category' },
      { model: ItemSubCategory, as: 'subcategory' }
    ]
  });
};

const updateItem = async (id, data) => {
  const item = await Item.findByPk(id);
  if (!item) throw new Error('Item not found');
  return await item.update(data);
};

const deleteItem = async (id) => {
  const item = await Item.findByPk(id);
  if (!item) throw new Error('Item not found');
  return await item.destroy();
};

module.exports = { createItem, getItems, getItemById, updateItem, deleteItem };
