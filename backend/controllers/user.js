const User = require('../models/user')

const createUser = async (req, res) => {
    const { name, email, password } = req.body
    console.log(name, email, password)
    if (!name || !email || !password) {
      return res
        .status(200)
        .json({ status: false, message: 'Detailed error message' })

    }
  try {
    console.log('in createuser')
    const user = await User.create({
      name: name,
      email: email,
      password: password,
    })
    console.log(user)

    res.json({ status: true, user: user })
  } catch (error) {
    return res.status(200).json({ status: false, message: 'Detailed error message' })

  }
}


const verifyUser = async (req, res) => {
  const { email, password } = req.body
  console.log(email, password)
  try {
    const token = await User.verifyUserAndGenerateToken(email, password) // Corrected order here
    if (!token) {
      return res.json({ status: false, error: 'Incorrect Email or Password' })
    }
    res.cookie('token', token)
    return res.json({ status: true, token: token })
  } catch (error) {
    return res.json({ status: false, error: 'Something went wrong' })
  }
}


module.exports = {
  createUser,
  verifyUser,
}
