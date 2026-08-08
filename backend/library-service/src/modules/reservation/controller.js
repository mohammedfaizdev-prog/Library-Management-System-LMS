const service = require("./service");
const { RESERVATION_MESSAGES } = require("./constants");

const createReservation = async (req, res) => {
    try {
        const reservation =
            await service.createReservation(req.body);

        res.status(201).json({
            success: true,
            message: RESERVATION_MESSAGES.CREATED,
            data: reservation,
        });
    } catch (error) {
        console.error(error);

        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const getAllReservations = async (req, res) => {
    try {
        const reservations =
            await service.getAllReservations();

        res.status(200).json({
            success: true,
            data: reservations,
        });
    } catch (error) {
        console.error(error);

        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const getReservationById = async (req, res) => {
    try {
        const reservation =
            await service.getReservationById(req.params.id);

        res.status(200).json({
            success: true,
            data: reservation,
        });
    } catch (error) {
        console.error(error);

        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

const updateReservation = async (req, res) => {
    try {
        const reservation =
            await service.updateReservation(
                req.params.id,
                req.body
            );

        res.status(200).json({
            success: true,
            message: RESERVATION_MESSAGES.UPDATED,
            data: reservation,
        });
    } catch (error) {
        console.error(error);

        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const cancelReservation = async (req, res) => {
    try {
        const reservation =
            await service.cancelReservation(req.params.id);

        res.status(200).json({
            success: true,
            message: RESERVATION_MESSAGES.CANCELLED,
            data: reservation,
        });
    } catch (error) {
        console.error(error);

        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteReservation = async (req, res) => {
    try {
        await service.deleteReservation(req.params.id);

        res.status(200).json({
            success: true,
            message: RESERVATION_MESSAGES.DELETED,
        });
    } catch (error) {
        console.error(error);

        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createReservation,
    getAllReservations,
    getReservationById,
    updateReservation,
    cancelReservation,
    deleteReservation,
};