import express from 'express'; //Imports express module
import { MongoClient } from 'mongodb'; //Imports Mongodb
import 'dotenv/config'; 

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let scores = null


//Creates express application imported from express module
const app = express();
//Port number is set to 3000
const port = 3000;

async function run() {

    // 1. Connect the client to the server
    await client.connect();
    const database = client.db('Database')
    scores = database.collection('Scores')
}

run()

//Tells the express app to use static files from the folder called "public"
app.use(express.static("public"));

//Server sends deck object from the API to the client
app.get('/getDeck', async (req, res)=>{
    let response = await fetch("https://deckofcardsapi.com/api/deck/new/draw/?count=1");
    let json = await response.json();  
    res.send(json);
}) 


//Client sends deck ID as a request, and server sends one card as a response
app.get('/draw', async (req, res) => {
    const deckReq = req.query.deck_id
    let response = await fetch(`https://deckofcardsapi.com/api/deck/${deckReq}/draw/?count=1`);
    let json = await response.json();  
    res.send(json);
})

app.use(express.json())

app.post('/submit', async (req, res) => {
    const score = req.body
    let response = await scores.insertOne(score)
    const scoreSend = await scores.find({}).toArray()
    res.status(200).json(scoreSend)
})

//Starts the app on port 3000
app.listen(port);