const express = require('express');
const repository = require('../Repository/urlRepository');

const getURL = async (reqURL) => {
    const existing = await repository.findURL(reqURL);
    const message = 'No url exists';

    if(existing) return existing;

    return message;
};

module.exports = {getURL};