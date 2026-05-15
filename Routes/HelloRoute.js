const express = require('express');
const router = express.Router();
const { simpleGet,getJson } = require('../Controller/HelloController');

router.get('/', simpleGet);
router.get('/json', getJson);
module.exports = router;