import express from 'express';
import  install  from '../controller/install.js';
import {  login, members, register } from '../auth/register.js';
import getAllUsersAndMembers from '../controller/users.js';
const router = express.Router();
router.get('/install', install);
router.post('/register', register);
router.post('/login', login);
router.post('/member', members);
router.get('/userslist', getAllUsersAndMembers);


export default router;