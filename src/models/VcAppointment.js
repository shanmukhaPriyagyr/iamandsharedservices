const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

module.exports = (sequelize) => {
    const VcAppointment = sequelize.define(
        'VcAppointment', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        appt_id: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        case_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        patient_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        patient_id: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        patient_mrn: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone_no: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        doctor_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        doctor_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        doctor_fees: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },
        specialization: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        appointment_date: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        slot_time: {
            type: DataTypes.TIME,
            allowNull: false,
        },
        payment_method: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        appointment_priority: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        source: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        is_doctor_joined: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        is_patient_joined: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        is_doctor_left: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        is_patient_left: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        // status: {
        //     type: DataTypes.ENUM('pending', 'completed', 'on going', 'cancelled'),
        //     allowNull: false,
        // },
        payment_status: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        isPackage: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        live_consultation: {
            type: DataTypes.ENUM('yes', 'no'),
            allowNull: false,
        },
        message: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        remarks: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        tag: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "VC",
        },
        trimester: {
            type: DataTypes.STRING,
            allowNull: true
        },
        package_name: {
            type: DataTypes.STRING,
            allowNull: true
        },
        doctor_url: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        patient_url: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        doctor_email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        patient_email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        start_time: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        end_time: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        session_duration: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        upload_session: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        status: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        patient_upload_document: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        doctor_upload_document: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        mom: {
            type: DataTypes.TEXT, // ✅ Use TEXT for longer transcriptions
            allowNull: true,
        },
    }, {
        tableName: 'vc_appointments',
        timestamps: true,
    });

    return VcAppointment;
};




