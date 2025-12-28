const {validateUser}=require('../services/authentication');

function checkForAuthentication(cookiename){
    return (req,res,next)=>{
        const tokencookievalue=req.cookies[cookiename];
        if(!tokencookievalue){
            return next();
        }
        try{
            const userPayload=validateUser(tokencookievalue);
            req.user=userPayload
        }
        catch(error){
        }
        return next();
    }
}

module.exports={checkForAuthentication}