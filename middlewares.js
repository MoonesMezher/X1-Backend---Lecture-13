const logger = (req, res, next) => {
    console.log(`${req.method} - ${req.url}`);

    next();
}

const role = (code) => {
    return (req, res, next) => {
        if(req.body?.code === code) next()
        else return res.status(400).json("STOP")
    }
}

module.exports = {
    logger,
    role
}