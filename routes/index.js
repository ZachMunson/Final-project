var express = require('express');
var router = express.Router();


router.get('/', function(req, res) {
  res.render('index', { title: 'Downtown Donuts' });
});


router.get('/menu', function(req, res) {
  res.render('menu', { title: 'Menu - Downtown Donuts' });
});


router.get('/about', function(req, res) {
  res.render('about', { title: 'About Us - Downtown Donuts' });
});


router.get('/comments', function(req, res) {
  res.render('comments', { title: 'Comments - Downtown Donuts' });
});


router.get('/order', function(req, res) {
  res.render('order', { title: 'Order - Downtown Donuts' });
});



module.exports = router;