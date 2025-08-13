const express=require('express');
const { createUser, verifyUser } = require('../controllers/user');
const router=express.Router();

router.route('/')
.post(createUser)


router.route('/signin')
.post(verifyUser)

module.exports=router;