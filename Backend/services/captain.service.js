const captainModel = require('../models/captain.model');

module.exports.createCaptain = async ({
    firstname, lastname, email, password,color, plate,capacity, type, verificationCode
}) => {
    if (!firstname || !email || !password || !color || !plate || !capacity || !type) {
        throw new Error('All fields are required');
    }

    const captain = await captainModel.create({
        fullname: {
            firstname,
            lastname
        },
        email,
        password,
        vehicleType: {
            color,
            plate,
            capacity,
            type
        },
        verificationCode
    });

    return captain;
};