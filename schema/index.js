const joi = require("joi")

const schemaRegistration = joi.object({
    name:joi.string()
    .alphanum()
    .required(),

    email:joi.string()
    .required(),

    password:joi.string()
    .min(5)
    .required()

})



const schemaLogin = joi.object({
    email:joi.string()
    .required(),

    password:joi.string()
    .required()
})


const schemaTodo = joi.object({
    title:joi.string().
    alphanum().
    required(),
    id:joi.number(),
    created:joi.string()
})

module.exports.schemaLogin = schemaLogin

module.exports.schemaRegistration = schemaRegistration

module.exports.schemaTodo=schemaTodo