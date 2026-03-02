import jwt from 'jsonwebtoken'
import User from '../models/userModel.js'


const protect = async (req, res, next) => {
    let token;
    token = req.cookies.jwt;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.userId).select('-password');
            next();
        } catch (error) {
            res.status(401);
            throw new Error('Not Authorized , Invalid Token --->');
        }
    } else {
        res.status(401);
        throw new Error('Not Authorized, No Token --->')
    }
}

const adminProtect = async (req, res, next) => {
    let token;
    token = req.cookies.admin_jwt;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.userId).select('-password');
            if (req.user && req.user.isAdmin) {
                next();
            } else {
                res.status(401);
                throw new Error('Not Authorized as Admin --->');
            }
        } catch (error) {
            res.status(401);
            throw new Error('Not Authorized , Invalid Admin Token --->');
        }
    } else {
        res.status(401);
        throw new Error('Not Authorized, No Admin Token --->')
    }
}

export { protect, adminProtect }