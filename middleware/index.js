const { autetification } = require("./autetification");
const { checkEmail } = require("./checkEmail");
const { getelementByid } = require("./getelementByid");
const { readBody, readBodyTodo } = require("./readBody");
const { readDb } = require("./readDb");
const { writeDb } = require("./writeDb");

module.exports = {
    readDb,
    writeDb,
    readBody,
    checkEmail,
    getelementByid,
    autetification,
    readBodyTodo
}