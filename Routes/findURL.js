const express = require('express');
const findUrlServices = require('../Services/findUrlServices');
const client = require('../Redis/redis');

const router = express.Router();

router.get("/:shortCode",async (req,res,next) => {
    const shortCode = req.params.shortCode;

    if(!shortCode){
        return res.status(400).json({message : "URL is required"});
    }
    try{

        //redis check
        const cachedRedis = await client.get(shortCode);
        if(cachedRedis)
        {
            return res.redirect(302 , cachedRedis);
        }

        //db check
        const dbUrl = await findUrlServices.getURL(shortCode);

        if(dbUrl)
        {
            await client.set(shortCode , dbUrl.url,'EX', 3600);
            console.log(dbUrl);
            return res.redirect(302 , dbUrl.url);
        }

        else{
            res.status(404).json({
                message: "No url found"
            });
        }
    }

    catch(err)
    {
        next(err);
    }
});

module.exports = router;