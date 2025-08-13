const jwt=require('jsonwebtoken')
const secretKey="********"
const createToken=(user)=>{
    return jwt.sign({
        name:user.name,
        email:user.email,
        id:user._id,
    },secretKey)
}
const verifyToken = (req, res, next) => {
  const token = req.cookies.token // Make sure the token is retrieved correctly
  if (!token) {
    return res
      .status(401)
      .json({ message: 'No token provided, authorization denied' })
  }

  try {
    const decoded = jwt.verify(token, secretKey)
    req.user = decoded // Attach user details to req.user
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Token is not valid' })
  }
}

module.exports={
    createToken,
    verifyToken,
}