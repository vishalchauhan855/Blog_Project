exports.verifyUser = async (req, res, next) => {

    const verify = req.session.user;

    if (!verify) {
        return res.status(401).json({
            success: false,
            message: "You are not authorized"
        });
    }

    next();
};
