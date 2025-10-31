const itemRepository = require('../repositories/itemRepository');

const createItem = async (data) => {
  return await itemRepository.createItem(data);
};

const getItems = async () => {
  return await itemRepository.getItems();
};

const getItemById = async (id) => {
  return await itemRepository.getItemById(id);
};

const updateItem = async (id, data) => {
  return await itemRepository.updateItem(id, data);
};

const deleteItem = async (id) => {
  return await itemRepository.deleteItem(id);
};

module.exports = { createItem, getItems, getItemById, updateItem, deleteItem };
