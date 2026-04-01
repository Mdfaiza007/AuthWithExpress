import jwt from "jsonwebtoken"

const jwtAuth = (req,res,next) => {
    const token = (req.cookies && req.cookies.token) || null;

    if(!token) {
        return res.status(401).json({
            success : false,
            message : "Unauthorized"
        })
    }

    try {
        const payload = jwt.verify(token, process.env.SECRET);
        req.user = { id: payload.id, email: payload.email };
    } catch (err) {
        return res.status(401).json({
            success : false,
            message : err.message
        })
    }

    next();
}

export default jwtAuth;