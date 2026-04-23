const jwt = require('jsonwebtoken')

const jwtMiddleware = (req, res, next) => {

    console.log("inside jwt middleware");
    const token = req.headers['authorization'].split(" ")[1]
    console.log(token);
    

    if (token) {
        console.log("inside");
        

        try {

            const jwtResponse = jwt.verify(token, process.env.jwt_password)
            console.log(jwtResponse);
            req.payload = jwtResponse.UserEmail

            next()

        }
        catch (err) {
            res.status(401).json("authorization failed, invalid token", err)
        }

    }
    else {
        res.status(401).json("Authorization failed...token is missing")
    }


}

module.exports = jwtMiddleware