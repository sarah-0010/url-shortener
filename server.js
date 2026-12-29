const express = require('express');
const app = express()
const port = 3000

const links = [];

app.use(express.json());

function makeCode() {

    const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let code = "";

    for(let i = 0; i < 6; i++){
        const randomNumbers = Math.floor(Math.random() * characters.length);
        code += characters[randomNumbers];
    }
    
    return code;
}

app.post('/api/links',(req,res) => {

    const {url} = req.body;

    if(!url) {
        return res.status(400).json({
            message: "Please enter a URL"
        });
    }

    let parsed;
    try{
        parsed = new URL(url);
    }
    catch{
        return res.status(400).json({
            message: 'Invalid URL'});
    } 

    if(parsed.protocol !== 'http:' &&
       parsed.protocol !== 'https:'){

        return res.status(400).json({
            message: 'URL must to be HTTP/HTTPS'
        });
    }

    let code;

    do {
        code = makeCode();
    } while (links.some(link => link.code === code));

    const newLink = {
        code,
        url,
        createdAt: new Date()
    };

    links.push(newLink);

    return res.status(201).json(newLink);

});

app.get("/api/links",(req,res) => {
    return res.status(200).json(links);
});

app.get("/:code", (req,res) => {

    const link = links.find(
        item => item.code === req.params.code
    );

    if(!link){
        return res.status(404).json({
            message: 'link in unknown or not found'
        });
    }

    return res.redirect(link.url);
});

app.listen(port,() => {
    console.log(`app running on port ${port}`)
});