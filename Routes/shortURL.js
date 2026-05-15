const express = require('express');
const shortURLServices = require('../Services/shortUrlServices');
const validateUrl = require('../Middleware/ValidateUrl');

const router = express.Router();

router.post('/short' , validateUrl , async (req,res, next) => {
    const reqURL = req.body?.url;

    if(!reqURL)
    {
        res.status(400).json({
            message : "Valid URL Required"
        });
    }

    try{
        const shortUrl = await shortURLServices.sendURL(reqURL);

        // Return the full short URL
        res.status(200).json({
            originalUrl: reqURL,
            shortCode: shortUrl,
            shortUrl: `${process.env.BASE_URL}/${shortUrl}`
        });
    }

    catch(err)
    {
        next(err);
    }
});

module.exports = router;