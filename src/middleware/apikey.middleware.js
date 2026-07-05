export const apikeyMiddleware=(req, res, next) => {
    const apikey = req.headers['x-api-key'];//Segun documentacion de express, los headers se acceden con minusculas, aunque en la peticion se envie con mayusculas, express lo convierte a minusculas
    if (!apikey || apikey !== process.env.APIKEY) {
        return res.status(401).json({ message: 'Unauthorized: Invalid API key' });
    }           
    next();
}
