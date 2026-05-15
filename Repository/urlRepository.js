const pool = require('../Database/database');

const findURL = async (reqURL) => {
    const result = await pool.query(`select url from url_short where short_url = $1` , [reqURL]);

    return result.rows[0] || null;
};

const saveURL = async (reqURL , generateURL) =>
{
    const click = 1;
    const saved = await pool.query(`insert into url_short (short_url , url, click_count) values ($1 , $2, $3)` , 
        [generateURL, reqURL, click]);

    return saved.rows[0] || null;    
};

module.exports = {findURL , saveURL};