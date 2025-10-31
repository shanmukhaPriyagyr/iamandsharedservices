const db = require('../models');
const { RolePermission, Module, SubModule, Screen, Menu, SubMenu, StaffRole } = db;

const createRolePermission = async (data) => {
  return await RolePermission.create(data);
};

const getRolePermissions = async () => {
  return await RolePermission.findAll();
};

const getRolePermissionById = async (id) => {
  return await RolePermission.findByPk(id);
};

const updateRolePermission = async (id, data) => {
  const rolePermission = await RolePermission.findByPk(id);
  if (!rolePermission) throw new Error('RolePermission not found');
  return await rolePermission.update(data);
};

const deleteRolePermission = async (id) => {
  const rolePermission = await RolePermission.findByPk(id);
  if (!rolePermission) throw new Error('RolePermission not found');
  return await rolePermission.destroy();
};

const getRolePermissionWithEntity = async (rolePermissionId) => {
  const rolePermission = await RolePermission.findByPk(rolePermissionId, {
    include: [
      {
        model: Module,
        as: 'module',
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
                    include: [{ model: SubMenu, as: 'subMenus' }],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  });

  if (!rolePermission) throw new Error('RolePermission not found');
  return rolePermission;
};

const getRolePermissionsHierarchyBKKKK = async (role_ids) => {
  const modules = await Module.findAll({
    include: [
      {
        model: RolePermission,
        as: 'rolePermissions',
        where: {
          role_id: { [db.Sequelize.Op.in]: role_ids }, // Use $in operator for array
          entityType: 'modules',
        },
        required: false,
      },
      {
        model: SubModule,
        as: 'subModules',
        include: [
          {
            model: RolePermission,
            as: 'rolePermissions',
            where: {
              role_id: { [db.Sequelize.Op.in]: role_ids }, // Use $in operator for array
              entityType: 'submodules',
            },
            required: false,
          },
          {
            model: Screen,
            as: 'screens',
            include: [
              {
                model: RolePermission,
                as: 'rolePermissions',
                where: {
                  role_id: { [db.Sequelize.Op.in]: role_ids }, // Use $in operator for array
                  entityType: 'screens',
                },
                required: false,
              },
              {
                model: Menu,
                as: 'menus',
                include: [
                  {
                    model: RolePermission,
                    as: 'rolePermissions',
                    where: {
                      role_id: { [db.Sequelize.Op.in]: role_ids }, // Use $in operator for array
                      entityType: 'menus',
                    },
                    required: false,
                  },
                  {
                    model: SubMenu,
                    as: 'subMenus',
                    include: [
                      {
                        model: RolePermission,
                        as: 'rolePermissions',
                        where: {
                          role_id: { [db.Sequelize.Op.in]: role_ids }, // Use $in operator for array
                          entityType: 'submenus',
                        },
                        required: false,
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  });

  return modules;
};

const getRolePermissionsHierarchy = async (roleId) => {
  // Fetch all modules with their hierarchical relationships
  const modules = await Module.findAll({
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
                    include: [
                      {
                        model: RolePermission,
                        as: 'rolePermissions',
                        where: {
                          role_id: roleId,
                          entityType: 'submenus',
                        },
                        required: false,
                      },
                    ],
                  },
                ],
                include: [
                  {
                    model: RolePermission,
                    as: 'rolePermissions',
                    where: {
                      role_id: roleId,
                      entityType: 'menus',
                    },
                    required: false,
                  },
                ],
              },
            ],
            include: [
              {
                model: RolePermission,
                as: 'rolePermissions',
                where: {
                  role_id: roleId,
                  entityType: 'screens',
                },
                required: false,
              },
            ],
          },
        ],
        include: [
          {
            model: RolePermission,
            as: 'rolePermissions',
            where: {
              role_id: roleId,
              entityType: 'submodules',
            },
            required: false,
          },
        ],
      },
      {
        model: RolePermission,
        as: 'rolePermissions',
        where: {
          role_id: roleId,
          entityType: 'modules',
        },
        required: false,
      },
    ],
  });

  // Build hierarchical structure with role permissions
  return modules.map((module) => ({
    ...module.toJSON(),
    rolePermissions: module?.rolePermissions || [],
    subModules: module?.subModules?.map((subModule) => ({
      ...subModule.toJSON(),
      rolePermissions: subModule?.rolePermissions || [],
      screens: subModule?.screens?.map((screen) => ({
        ...screen.toJSON(),
        rolePermissions: screen?.rolePermissions || [],
        menus: screen?.menus?.map((menu) => ({
          ...menu.toJSON(),
          rolePermissions: menu?.rolePermissions || [],
          subMenus: menu?.subMenus?.map((subMenu) => ({
            ...subMenu.toJSON(),
            rolePermissions: subMenu?.rolePermissions || [],
          })),
        })),
      })),
    })) || [],
  }));
};


const getRoleEffectivePermissions = async (staffId, roleId) => {
  const permissions = await db.sequelize.query(
    `
      SELECT
        p.entity,
        p.entity_id,
        p.action,
        COALESCE(sp.allow, 1) AS is_allowed
      FROM
        permissions p
      LEFT JOIN role_permissions rp ON rp.permission_id = p.id
      LEFT JOIN staff_permissions sp ON sp.permission_id = p.id AND sp.staff_id = :staffId
      WHERE rp.role_id = :roleId;
    `,
    {
      replacements: { staffId, roleId },
      type: db.sequelize.QueryTypes.SELECT,
    }
  );

  return permissions;
};

const getSideBarMenus = async (user) => {
  const modules = await Module.findAll({
    include: [
      {
        model: RolePermission,
        as: 'rolePermissions',
        where: {
          role_id: { [db.Sequelize.Op.in]: user.role_ids },
          entityType: 'modules',
        },
        required: true, // Ensures records are only included if there is a matching RolePermission
      },
      {
        model: SubModule,
        as: 'subModules',
        // required: true, // Ensures SubModules are included only if they match the conditions
        include: [
          {
            model: RolePermission,
            as: 'rolePermissions',
            where: {
              role_id: { [db.Sequelize.Op.in]: user.role_ids },
              entityType: 'submodules',
            },
            required: true, // Ensures records are included only if there is a matching RolePermission
          },
        ],
      },
    ],
  });

  return modules;
};



const getSideBarMenusByStaffId = async (staff_id) => {
  const staffRoles = await StaffRole.findAll({ where: { staff_id } });
  const user = {
    role_ids: staffRoles.map((sr) => sr.role_id)
  };
  return await getSideBarMenus(user); // Leverage the existing `getSideBarMenus` function
};

const getOverAllPermissionsByStaffId = async (staff_id) => {
  const staffRoles = await StaffRole.findAll({ where: { staff_id } });
  const roleIds = staffRoles.map((sr) => sr.role_id);

  return await getRolePermissionsHierarchy(roleIds);
};

const getScreensByModuleId = async (user, module_id) => {
  return await Screen.findAll({
    where: { module_id },
    include: [
      {
        model: RolePermission,
        as: 'rolePermissions',
        where: {
          role_id: { [db.Sequelize.Op.in]: user.role_ids }, // Use $in operator for array
          entityType: 'screens',
        },
        required: true,
      },
    ],
  });
};

const getScreensBySubModuleId = async (user, submodule_id) => {
  return await Screen.findAll({
    where: { submodule_id },
    include: [
      {
        model: RolePermission,
        as: 'rolePermissions',
        where: {
          role_id: { [db.Sequelize.Op.in]: user.role_ids }, // Use $in operator for array
          entityType: 'screens',
        },
        required: true,
      },
    ],
  });
};

const getScreens = async (user, module_id, submodule_id) => {
  // Determine the filter based on whether submodule_id is provided
  const whereCondition = submodule_id 
    ? { submodule_id }
    : { module_id };

  return await Screen.findAll({
    where: whereCondition,
    include: [
      {
        model: RolePermission,
        as: 'rolePermissions',
        where: {
          role_id: { [db.Sequelize.Op.in]: user.role_ids }, // Use $in operator for array
          entityType: 'screens',
        },
        required: true,
      },
      {
        model: Menu,
        as: 'menus',
        include: [
          {
            model: RolePermission,
            as: 'rolePermissions',
            where: {
              role_id: { [db.Sequelize.Op.in]: user.role_ids }, // Use $in operator for array
              entityType: 'menus',
            },
            required: true,
          },
          {
            model: SubMenu,
            as: 'subMenus',
            include: [
              {
                model: RolePermission,
                as: 'rolePermissions',
                where: {
                  role_id: { [db.Sequelize.Op.in]: user.role_ids }, // Use $in operator for array
                  entityType: 'submenus',
                },
                required: true,
              },
            ],
          },
        ],
      },
    ],
    order: [[{ model: Menu, as: 'menus' }, 'display_order', 'ASC']],
  });
};

const getOnlyScreens= async (user, module_id, submodule_id) => {
  // Determine the filter based on whether submodule_id is provided
  const whereCondition = submodule_id 
    ? { submodule_id }
    : { module_id };

  return await Screen.findAll({
    where: whereCondition,
    include: [
      {
        model: RolePermission,
        as: 'rolePermissions',
        where: {
          role_id: { [db.Sequelize.Op.in]: user.role_ids }, // Use $in operator for array
          entityType: 'screens',
        },
        required: true,
      }
    ],
  });
};



const getMenusByScreenId = async (user, screen_id) => {
  return await Menu.findAll({
    where: { screen_id },
    include: [
      {
        model: RolePermission,
        as: 'rolePermissions',
        where: {
          role_id: { [db.Sequelize.Op.in]: user.role_ids }, // Use $in operator for array
          entityType: 'menus',
        },
        required: true,
      },
    ],
  });
};

const getSubMenusByMenuId = async (user, menu_id) => {
  return await SubMenu.findAll({
    where: { screen_id },
    include: [
      {
        model: RolePermission,
        as: 'rolePermissions',
        where: {
          role_id: { [db.Sequelize.Op.in]: user.role_ids }, // Use $in operator for array
          entityType: 'submenus',
        },
        required: true,
      },
    ],
  });
};

const getPermissionsByEntityType = async (entityType, entityId = null, user, role_id) => {
  if (!user || !user.role_ids || user.role_ids.length === 0) {
    throw new Error('User must have valid role_ids');
  }

  const roleIds = user.role_ids; // Extract role IDs from the user object

  // const whereCondition = {
  //   entityType,
  //   role_id: { [db.Sequelize.Op.in]: roleIds },
  // };
  const whereCondition = {
    entityType,
    role_id: role_id ? role_id : { [db.Sequelize.Op.in]: roleIds },
  };

  // Add `entity_id` condition if provided
  if (entityId) {
    whereCondition.entity_id = entityId;
  }

  // Define a reusable include configuration
  const entityIncludeMap = {
    modules: {
      model: Module,
      as: 'module',
    },
    submodules: {
      model: SubModule,
      as: 'subModule',
    },
    screens: {
      model: Screen,
      as: 'screen',
    },
    menus: {
      model: Menu,
      as: 'menu',
    },
    submenus: {
      model: SubMenu,
      as: 'subMenu',
    },
  };

  // Get the include configuration for the given `entityType`
  const includeConfig = entityIncludeMap[entityType] ? [entityIncludeMap[entityType]] : [];

  // Fetch RolePermissions with the dynamically built include configuration
  const permissions = await RolePermission.findAll({
    where: whereCondition,
    include: includeConfig,
  });

  // Simplify the response structure to remove redundant nested `rolePermissions`
  const optimizedResponse = permissions.map((permission) => {
    const { rolePermissions, ...rest } = permission.toJSON();
    return rest;
  });

  return optimizedResponse;
};

const getRolePermissionByRoleId = async (id) => {
  const entityIncludeMap = [
    {
      model: Module,
      as: 'module',
    },
    {
      model: SubModule,
      as: 'subModule',
    },
    {
      model: Screen,
      as: 'screen',
    },
    {
      model: Menu,
      as: 'menu',
    },
    {
      model: SubMenu,
      as: 'subMenu',
    },
  ];

  // Fetch RolePermissions with the dynamically built include configuration
  const permissions = await RolePermission.findAll({
    where: { role_id: id },
    include: entityIncludeMap,
  });

  // Simplify the response structure to remove redundant nested `rolePermissions`
  const optimizedResponse = permissions.map((permission) => {
    const { rolePermissions, ...rest } = permission.toJSON();
    return rest;
  });

  return optimizedResponse;
};



module.exports = {
  createRolePermission,
  getRolePermissions,
  getRolePermissionById,
  updateRolePermission,
  deleteRolePermission,
  getRolePermissionWithEntity,
  getRolePermissionsHierarchy,
  getRoleEffectivePermissions,
  getSideBarMenus,
  getSideBarMenusByStaffId,
  getOverAllPermissionsByStaffId,
  getScreensByModuleId,
  getScreensBySubModuleId,
  getScreens,
  getMenusByScreenId,
  getSubMenusByMenuId,
  getPermissionsByEntityType,
  getOnlyScreens,
  getRolePermissionByRoleId
};
