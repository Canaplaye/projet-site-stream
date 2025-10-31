const express = require('express');
const fs = require('node:fs');
const app = express();
const port = 8888;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.static('public/images'));
app.use(express.static('html'));

app.get('/index.ejs', (req, res) => {
res.render('index', {});
});
    
//app.get('/recettes.html', (req, res) => {
//res.render('recettes', {});
//});
        
//app.get('/contact.html', (req, res) => {
//res.render('contact', {});
//});
            
//app.get('/connexion.ejs', (req, res) => {
//res.render('connexion', {});

//});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});