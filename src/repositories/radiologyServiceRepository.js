const db = require('../models');
const { Op } = require('sequelize');
const Department = db.Department;
const Hospital = db.Hospital;
const HospitalLocation = db.HospitalLocation;
const SubDepartment = db.SubDepartment;
const RadiologyServiceList = db.RadiologyServiceList;
const RadiologyServiceScheduling = db.RadiologyServiceScheduling;



const RadiologyResultTemplate = db.RadiologyResultTemplate;
const createRadiologyService = async (data) => {
    const { hospital_id, unit_id, department_id, department_name, sub_department_id, sub_department_name, service_name, procedure_code, is_active } = data;

    // Check if the hospital exists
    const hospital = await Hospital.findByPk(hospital_id);
    if (!hospital) throw new Error('Invalid hospital');

    // Check if the department already exists
    const existingradiologyService = await RadiologyServiceList.findOne({
        where: {
            hospital_id,
            unit_id,
            department_id,
            sub_department_id,
            service_name,
        },
    });

    if (existingradiologyService) {
        throw new Error('RadiologyService already exists');
    }

    // Create the department if it doesn't exist
    return await RadiologyServiceList.create(data);
};


const getRadiologyService = async (filters) => {
    const { hospital_id, unit_id, department_id, sub_department_id } = filters;
    const whereClause = {
        ...(hospital_id && { hospital_id: hospital_id }),
        ...(unit_id && { unit_id: unit_id }),
        ...(department_id && { department_id: department_id }),
        ...(sub_department_id && { sub_department_id: sub_department_id }),
    };
    return await RadiologyServiceList.findAll({
        where: whereClause, // Apply filters dynamically
        include: [
            { model: Hospital, as: 'hospital' },
            { model: HospitalLocation, as: 'hospitalLocation' },
            { model: Department, as: 'departments' },
            { model: SubDepartment, as: 'subdepartment' },
        ],
    });
};


const updateRadiologyService = async (id, data) => {
    const radiologyService = await RadiologyServiceList.findByPk(id);
    if (!radiologyService) throw new Error('RadiologyService not found');

    // const { hospital_id, unit_id, department_id, sub_department_name, service_name, is_active } = data;
    return await radiologyService.update(data);
};

const deleteRadiologyService = async (id) => {
    const radiologyService = await RadiologyServiceList.findByPk(id);
    if (!radiologyService) throw new Error('Modality not found');
    return await radiologyService.destroy();
};

// const findById = async (id) => {
//   return await Department.findByPk(id, {
//     include: [{ model: Hospital, as: 'hospital' }, { model: HospitalLocation, as: 'hospitalLocation' },]
//   });
// };


const createRadiologyServiceScheduling = async (data) => {
    try {
        // Check if a record with overlapping times exists
        const overlappingScheduling = await RadiologyServiceScheduling.findOne({
            where: {
                week_day: data.week_day,
                service_name: data.service_name,
                sub_department_name: data.sub_department_name,
                [Op.or]: [
                    // {
                    //   from_time: { [Op.between]: [data.from_time, data.to_time] },
                    // },
                    // {
                    //   to_time: { [Op.between]: [data.from_time, data.to_time] },
                    // },
                    {
                        from_time: { [Op.lte]: data.from_time },
                        to_time: { [Op.gte]: data.to_time },
                    },
                    {
                        from_time: { [Op.gte]: data.from_time },
                        to_time: { [Op.lte]: data.to_time },
                    },
                ],
            },
        });

        if (overlappingScheduling) {
            return { exists: true, reason: 'Time overlap', record: overlappingScheduling };
        }

        // If no duplicate or overlap, create a new record
        const newScheduling = await RadiologyServiceScheduling.create(data);
        return { exists: false, record: newScheduling };
    } catch (error) {
        console.error('Repository Error:', error.message);
        throw error;
    }
};
const fetchRadiologyServiceSchedulingByService = async (filters) => {
    try {
        const { hospital_id, unit_id, department_id, sub_department_id, service_id, week_day } = filters;

        const whereClause = {
            ...(hospital_id && { hospital_id }),
            ...(unit_id && { unit_id }),
            ...(department_id && { department_id }),
            ...(sub_department_id && { sub_department_id }),
            ...(service_id && { service_id }),
            ...(week_day && { week_day }),
        };

        const schedules = await RadiologyServiceScheduling.findAll({
            where: whereClause,
            order: [['from_time', 'ASC']],
        });

        return schedules;
    } catch (error) {
        console.error('Repository Error:', error.message);
        throw error;
    }
};
const fetchRadiologyServiceScheduling = async (filters) => {
    try {
        const { hospital_id, unit_id } = filters;

        const whereClause = {
            ...(hospital_id && { hospital_id }),
            ...(unit_id && { unit_id }),
        };

        const schedules = await RadiologyServiceScheduling.findAll({
            where: whereClause,
            order: [['from_time', 'ASC']],
        });

        return schedules;
    } catch (error) {
        console.error('Repository Error:', error.message);
        throw error;
    }
};



const createRadiologyResultTemplate = async (data) => {
    const { hospital_id, unit_id, department_id, department_name, sub_department_id, sub_department_name, service_id, service_name, service_type, existing_format, format, gender, is_active, status } = data;

    // Check if the hospital exists
    const hospital = await Hospital.findByPk(hospital_id);
    if (!hospital) throw new Error('Invalid hospital');

    // Check if the department already exists
    const existingradiologyresulttemplate = await RadiologyResultTemplate.findOne({
        where: {
            hospital_id,
            unit_id,
            department_id,
            sub_department_id,
            service_id,
            format
        },
    });

    if (existingradiologyresulttemplate) {
        throw new Error('RadiologyResultTemplate already exists');
    }

    // Create the department if it doesn't exist
    return await RadiologyResultTemplate.create(data);
};


const getRadiologyResultTemplate = async (filters) => {
    const { hospital_id, unit_id, department_id, sub_department_id, service_id } = filters;
    const whereClause = {
        ...(hospital_id && { hospital_id: hospital_id }),
        ...(unit_id && { unit_id: unit_id }),
        ...(department_id && { department_id: department_id }),
        ...(sub_department_id && { sub_department_id: sub_department_id }),
        ...(service_id && { service_id: service_id }),
    };
    return await RadiologyResultTemplate.findAll({
        where: whereClause, // Apply filters dynamically
        include: [
            { model: Hospital, as: 'hospital' },
            { model: HospitalLocation, as: 'hospitalLocation' },
            { model: Department, as: 'departments' },
            { model: SubDepartment, as: 'subdepartment' },
            { model: RadiologyServiceList, as: 'radiologyservicelist' },
        ],
    });
};








const updateRadiologyResultTemplate = async (id, data) => {
    const radiologyresulttemplate = await RadiologyResultTemplate.findByPk(id);
    if (!radiologyresulttemplate) throw new Error('radiologyresulttemplate not found');

    // const { hospital_id, unit_id, department_id, sub_department_name, investigation_id, investigation_name, test_id, test_name, parameter_name, is_active } = data;
    return await radiologyresulttemplate.update(data);
};
const deleteRadiologyResultTemplate = async (id) => {
    const radiologyresulttemplate = await RadiologyResultTemplate.findByPk(id);
    if (!radiologyresulttemplate) throw new Error('radiologyresulttemplate not found');
    return await radiologyresulttemplate.destroy();
};
const getRadiologyServiceList = async ({ hospital_id, unit_id }) => {
    const whereConditions = {};
    if (hospital_id) {
        whereConditions.hospital_id = hospital_id;
    }
    if (unit_id) {
        whereConditions.unit_id = unit_id;
    }
    return await RadiologyServiceList.findAll({
        where: whereConditions, // Apply filters dynamically
        include: [
            { model: Hospital, as: 'hospital' },
            { model: HospitalLocation, as: 'hospitalLocation' },
        ],
    });
};


module.exports = { createRadiologyService, getRadiologyService, updateRadiologyService, deleteRadiologyService, createRadiologyServiceScheduling, fetchRadiologyServiceSchedulingByService, fetchRadiologyServiceScheduling, createRadiologyResultTemplate, getRadiologyResultTemplate, getRadiologyServiceList, updateRadiologyResultTemplate, deleteRadiologyResultTemplate };