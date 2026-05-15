const express = require('express');
const router = express.Router();

const { Student,PutStudent } = require('../Controller/StudController');

router.get('/study', Student);
router.post('/put', PutStudent);
module.exports = router;    