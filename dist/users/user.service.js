"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
// src/users/user.service.ts
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = require("../_helpers/db");
exports.userService = {
    getAll,
    getById,
    create,
    update,
    delete: _delete,
};
async function getAll() {
    return await db_1.db.User.findAll();
}
async function getById(id) {
    return await getUser(id);
}
async function create(params) {
    const existingUser = await db_1.db.User.findOne({ where: { email: params.email } });
    if (existingUser) {
        throw new Error(`Email "${params.email}" is already registered`);
    }
    const passwordHash = await bcryptjs_1.default.hash(params.password, 10);
    await db_1.db.User.create({
        ...params,
        passwordHash
    });
}
async function update(id, params) {
    const user = await getUser(id);
    if (params.password) {
        // Use type assertion to allow adding passwordHash to params
        params.passwordHash = await bcryptjs_1.default.hash(params.password, 10);
        delete params.password; // Remove plain password
    }
    // Update user
    await user.update(params);
}
async function _delete(id) {
    const user = await getUser(id);
    await user.destroy();
}
// Helper: Get user or throw error
async function getUser(id) {
    const user = await db_1.db.User.scope('withHash').findByPk(id);
    if (!user) {
        throw new Error('User not found');
    }
    return user;
}
