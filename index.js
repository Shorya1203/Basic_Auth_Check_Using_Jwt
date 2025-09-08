const express = require("express");
const jwt = require("jsonwebtoken");
const jwtpassword = "123456" ; 

const ALL_USERS = [
    {
        username: "shorya@gmail.com",
        password: "shorya123",
        name: "Shorya"
    },
    {
        username: "raman@gmail.com",
        password: "raman123",
        name: "Raman"
    },
    {
        username: "sharma@gmail.com",
        password: "sharma123",
        name: "Sharma"
    }
]

const app = express() ; 

app.use(express.json());


app.get('/find', (req, res) => {
    const authHeader = req.headers.authorization ;
    const jwtToken = authHeader.split(" ")[1] ;

    try {
        const payload = jwt.verify(jwtToken, jwtpassword);
        res.send(ALL_USERS);
    } catch (e) {
        res.status(401).send("Invalid JWT Token");
    }
    
})

app.post('/login', (req, res) => {
    const username = req.body.username ;
    const password = req.body.password ;


    const jwtToken = jwt.sign({username}, jwtpassword) ;

    res.send({jwtToken}) ;
})

app.listen(3000) ;
