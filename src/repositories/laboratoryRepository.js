const db = require('../models');
const { Op } = require('sequelize');
const Department = db.Department;
const Hospital = db.Hospital;
const HospitalLocation = db.HospitalLocation;
const SubDepartment = db.SubDepartment;
const LaboratoryInvestigationList = db.LaboratoryInvestigationList;
const LaboratoryTestList = db.LaboratoryTestList;



const LaboratoryTestParametersList = db.LaboratoryTestParametersList;
const createLaboratoryInvestigation = async (data) => {
    const { hospital_id, unit_id, department_id, department_name, sub_department_id, sub_department_name, investigation_name, is_active } = data;


    const hospital = await Hospital.findByPk(hospital_id);
    if (!hospital) throw new Error('Invalid hospital');


    const existinglboratoryinvestigation = await LaboratoryInvestigationList.findOne({
        where: {
            hospital_id,
            unit_id,
            department_id,
            sub_department_id,
            investigation_name,
        },
    });

    if (existinglboratoryinvestigation) {
        throw new Error('LaboratoryInvestigation already exists');
    }


    return await LaboratoryInvestigationList.create(data);
};


const getLaboratoryInvestigation = async ({ hospital_id, unit_id, department_id, sub_department_id }) => {
    const whereConditions = {};


    if (hospital_id) {
        whereConditions.hospital_id = hospital_id;
    }
    if (unit_id) {
        whereConditions.unit_id = unit_id;
    }
    if (department_id) {
        whereConditions.department_id = department_id;
    }
    if (sub_department_id) {
        whereConditions.sub_department_id = sub_department_id;
    }
    return await LaboratoryInvestigationList.findAll({
        where: whereConditions, // Apply filters dynamically
        include: [
            { model: Hospital, as: 'hospital' },
            { model: HospitalLocation, as: 'hospitalLocation' },
            { model: Department, as: 'departments' },
            { model: SubDepartment, as: 'subdepartment' },
        ],
    });
};


const updateLaboratoryInvestigation = async (id, data) => {
    const laboratoryinvestigation = await LaboratoryInvestigationList.findByPk(id);
    if (!laboratoryinvestigation) throw new Error('laboratoryinvestigation not found');

    // const { hospital_id, unit_id, department_id, sub_department_name, investigation_name, is_active } = data;
    return await laboratoryinvestigation.update(data);
};


const deleteLaboratoryInvestigation = async (id) => {
    try {
        const laboratoryinvestigation = await LaboratoryInvestigationList.destroy({
            where: { id }
        });
        return laboratoryinvestigation;
    } catch (error) {
        console.error('Error deleting role:', error.message);
        throw error;
    }
};
const createLaboratoryTest = async (data) => {
    const { hospital_id, unit_id, department_id, department_name, sub_department_id, sub_department_name, investigation_id, investigation_name, test_name, investigation_code, turn_around_time, is_active } = data;


    const hospital = await Hospital.findByPk(hospital_id);
    if (!hospital) throw new Error('Invalid hospital');


    const existinglboratorytest = await LaboratoryTestList.findOne({
        where: {
            hospital_id,
            unit_id,
            department_id,
            sub_department_id,
            investigation_id,
            test_name
        },
    });

    if (existinglboratorytest) {
        throw new Error('LaboratoryTest already exists');
    }


    return await LaboratoryTestList.create(data);
};

const getLaboratoryTest = async (filters) => {
    const { hospital_id, unit_id, department_id, sub_department_id, investigation_id } = filters;
    const whereClause = {
        ...(hospital_id && { hospital_id: hospital_id }),
        ...(unit_id && { unit_id: unit_id }),
        ...(department_id && { department_id: department_id }),
        ...(sub_department_id && { sub_department_id: sub_department_id }),
        ...(investigation_id && { investigation_id: investigation_id }),
    };
    return await LaboratoryTestList.findAll({
        where: whereClause,
        include: [
            { model: Hospital, as: 'hospital' },
            { model: HospitalLocation, as: 'hospitalLocation' },
            { model: Department, as: 'departments' },
            { model: SubDepartment, as: 'subdepartment' },
            { model: LaboratoryInvestigationList, as: 'laboratoryinvestigationlist' },
        ],
    });
};


const updateLaboratoryTest = async (id, data) => {
    const laboratoryinvestigationtest = await LaboratoryTestList.findByPk(id);
    if (!laboratoryinvestigationtest) throw new Error('laboratoryinvestigationtest not found');

    const { hospital_id, unit_id, department_id, sub_department_name, investigation_id, investigation_name, test_name, is_active } = data;
    return await laboratoryinvestigationtest.update(data);
};

const deleteLaboratoryTest = async (id) => {
    const laboratoryinvestigationtest = await LaboratoryTestList.findByPk(id);
    if (!laboratoryinvestigationtest) throw new Error('laboratoryinvestigationtest not found');
    return await laboratoryinvestigationtest.destroy();
};




const createLaboratoryTestParameter = async (data) => {
    const { hospital_id, unit_id, department_id, department_name, sub_department_id, sub_department_name, investigation_id, investigation_name, test_id, test_name, parameter_name, is_active } = data;


    const hospital = await Hospital.findByPk(hospital_id);
    if (!hospital) throw new Error('Invalid hospital');


    const existinglboratorytestparameter = await LaboratoryTestParametersList.findOne({
        where: {
            hospital_id,
            unit_id,
            department_id,
            sub_department_id,
            investigation_id,
            test_id,
            parameter_name
        },
    });

    if (existinglboratorytestparameter) {
        throw new Error('LaboratoryTestParameter already exists');
    }

    // Create the department if it doesn't exist
    return await LaboratoryTestParametersList.create(data);
};


const getLaboratoryTestParameter = async (filters) => {
    const { hospital_id, unit_id, department_id, sub_department_id, investigation_id, test_id } = filters;
    const whereClause = {
        ...(hospital_id && { hospital_id: hospital_id }),
        ...(unit_id && { unit_id: unit_id }),
        ...(department_id && { department_id: department_id }),
        ...(sub_department_id && { sub_department_id: sub_department_id }),
        ...(investigation_id && { investigation_id: investigation_id }),
        ...(test_id && { test_id: test_id }),
    };
    return await LaboratoryTestParametersList.findAll({
        where: whereClause,
        include: [
            { model: Hospital, as: 'hospital' },
            { model: HospitalLocation, as: 'hospitalLocation' },
            { model: Department, as: 'departments' },
            { model: SubDepartment, as: 'subdepartment' },
            { model: LaboratoryInvestigationList, as: 'laboratoryinvestigationlist' },
            { model: LaboratoryTestList, as: 'laboratorytestlist' },
        ],
    });
};


const updateLaboratoryTestParameter = async (id, data) => {
    const laboratoryinvestigationtestparameter = await LaboratoryTestParametersList.findByPk(id);
    if (!laboratoryinvestigationtestparameter) throw new Error('laboratoryinvestigationtestparameter not found');

    const { hospital_id, unit_id, department_id, sub_department_name, investigation_id, investigation_name, test_id, test_name, parameter_name, is_active } = data;
    return await laboratoryinvestigationtestparameter.update(data);
};

const deleteLaboratoryTestParameter = async (id) => {
    const laboratoryinvestigationtestparameter = await LaboratoryTestParametersList.findByPk(id);
    if (!laboratoryinvestigationtestparameter) throw new Error('laboratoryinvestigationtestparameter not found');
    return await laboratoryinvestigationtestparameter.destroy();
};

const getLaboratoryTestList = async ({ hospital_id, unit_id }) => {
    const whereConditions = {};


    if (hospital_id) {
        whereConditions.hospital_id = hospital_id;
    }
    if (unit_id) {
        whereConditions.unit_id = unit_id;
    }
    return await LaboratoryTestList.findAll({
        where: whereConditions,
        include: [
            { model: Hospital, as: 'hospital' },
            { model: HospitalLocation, as: 'hospitalLocation' },
        ],
    });
};
module.exports = { createLaboratoryInvestigation, getLaboratoryInvestigation, updateLaboratoryInvestigation, deleteLaboratoryInvestigation, createLaboratoryTest, getLaboratoryTest, updateLaboratoryTest, deleteLaboratoryTest, createLaboratoryTestParameter, getLaboratoryTestParameter, updateLaboratoryTestParameter, deleteLaboratoryTestParameter, getLaboratoryTestList };