const expres=require('express')
const router=expres.Router()
const { verifyToken }=require('../midelware/verifyToken')

router.get('/', verifyToken,(req, res)=>{
    res.state(200).send('Dashboard'+req.user.email)
})
module.exports=router