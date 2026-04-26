// sr/middleware/validateRequest.ts
import type { Request,NextFunction } from 'express';
import type e = require('express');
import Joi from 'joi';
import isSchema = require('joi');
import options = require('joi');

export function validateRequest(
    req: Request,
    next: e.NextFunction,
    schema: Joi.ObjectSchema
): void {
    const options = {
        abortEarly: false,
        allowUnknown: true,
        stripUnknown: true
    };
    
    const { error,value } = schema.validate(req.body, options);

    if(error) {
        next(`Validation error: ${error.details.map((d) => d.message).join(', ')}`);
    }else {
        req.body = value;
        next();
    }
}