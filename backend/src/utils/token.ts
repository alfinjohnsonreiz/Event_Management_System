import jwt from 'jsonwebtoken'

export const generateAccessToken=(user:any)=>{
    const token=jwt.sign(user,'accesskey',{
        expiresIn:"1h"
    })
    return token
}