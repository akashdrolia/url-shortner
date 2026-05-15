const express = require('express');
const {body , validationResult} = require('express-validator');

const validateUrl = [
    body('url')
    .notEmpty().withMessage('URL is required')
    .isURL().withMessage('Valid URL is required'),

    (req,res,next) => {
        const errors = validationResult(req);

        if(!errors.isEmpty())
        {
            return res.status(400).json({
                success : false,
                error : errors.array().map(e => e.msg) 
            });
        }

        next();
    }
];

module.exports = validateUrl;