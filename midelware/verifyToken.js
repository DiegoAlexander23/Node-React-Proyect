const jwt=require("jsonwebtoken")

exports.verifyToken=(req, res)=>{
    const autorization=req.headers.autorization
    console.log(autorization)
    if(!autorization){
        return res.status(401).json({error:"Toke no enviado"})
    }
    try {
        const token=autorization.split(" ")[1]
        req.user=jwt.verify(token, "secret-key")
        next()
    } catch (error) {
        return res.status(401).json({error:error.messsage})
    }
}