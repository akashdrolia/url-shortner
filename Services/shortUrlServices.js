const express = require('express');
const {nanoid} = require('nanoid');
const urlRepository = require('../Repository/urlRepository')

const sendURL = async (reqURL) => {

    const shortURL = nanoid(7);
    const result = await urlRepository.saveURL(reqURL , shortURL);

    return shortURL;
}

module.exports = {sendURL};