const button1 = document.getElementById('button1')
const button2 = document.getElementById('button2')
const button3 = document.getElementById('button3')
const button4 = document.getElementById('button4')
const cardImg1 = document.getElementById('cardImg1')
const cardImg2 = document.getElementById('cardImg2')
const cardImg3 = document.getElementById('cardImg3')
const cardImg4 = document.getElementById('cardImg4')
const bodyText = document.getElementById('bodyText')
const leaderboard = document.getElementById('leaderboard')
const leaderboardBody = document.getElementById('leaderboardBody')

let deck = null
let card1 = null
let card2 = null
let card3 = null
let card4 = null
let cardCount = 0
let optionChosen = 0
let drawnCards = 0
let scoreSubmitted = false

async function drawCardCall(id) {
    //Get a card from the server passing the deck ID saved locally
    let response = await fetch(`/draw?deck_id=${id}`);
    return response.json();
}

//Get a deck object from the server and save it locally
async function getDeck() {
     let response = await fetch("/getDeck");
     return response.json();
 }  

getDeck().then(data=>{
     deck = data
 })

async function submit(score, name='user') {
    //Send a POST request to the server with the user's score and their name, the entire leaderboard is returned
    let response = await fetch('/submit',{
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            'Score': score,
            'Name': name
        })
    });
    return response.json();
}

button1.addEventListener('click', event=>{
    optionChosen = 1
    drawCard()
})

button2.addEventListener('click', event=>{
    optionChosen = 2
    drawCard()
})

button3.addEventListener('click', event=>{
    optionChosen = 3
    drawCard()
})

button4.addEventListener('click', event=>{
    optionChosen = 4
    drawCard()
})

function drawCard(){
    drawCardCall(deck["deck_id"]).then(data=>{

        if(data["remaining"] == 1){
            getDeck().then(data=>{
                deck = data
            })            
        }

        //Change value from word to number 
        if(data["cards"][0]["value"] == "JACK"){
           data["cards"][0]["value"] = 11 
        }
        if(data["cards"][0]["value"] == "QUEEN"){
           data["cards"][0]["value"] = 12
        }
        if(data["cards"][0]["value"] == "KING"){
           data["cards"][0]["value"] = 13
        }
        if(data["cards"][0]["value"] == "ACE"){
           data["cards"][0]["value"] = 14 
        }

        cardCount += 1
        if(cardCount == 1){
            card1 = data["cards"][0]
            cardImg1.src = data["cards"][0]["image"]
            setText("Is the next card Higher or Lower than the first card?", "Higher", "Lower")
        } else if(cardCount == 2){
            card2 = data["cards"][0]
            cardImg2.src = data["cards"][0]["image"]
            setText("Is the next card Inside or Outside the value of the first two cards?", "Inside", "Outside")
        } else if(cardCount == 3){
            card3 = data["cards"][0]
            cardImg3.src = data["cards"][0]["image"]
            setText("Is the next card Hearts, Diamonds, Spades, or Clubs?", "Hearts", "Diamonds", "Spades", "Clubs")
        } else if(cardCount == 4){
            card4 = data["cards"][0]
            cardImg4.src = data["cards"][0]["image"]
        }

        const value = data["cards"][0]["value"]
        const suit = data["cards"][0]["suit"]
        console.log(value + " of " + suit.charAt(0).toUpperCase() + suit.slice(1).toLowerCase())
       

        rideTheBus()
        if(card4){
            setText(`You won in ${drawnCards} tries!`)
            button1.hidden = true
            button2.hidden = true
            button3.hidden = true
            button4.hidden = true

            if(!scoreSubmitted){
                scoreSubmitted = true
                //Prompt user for a name
                const name = prompt('Enter your name:')
                //Call submit function 
                submit(drawnCards, name).then(data=>{
                    console.log("Score submitted to leaderboard!")

                    leaderboard.hidden = false
                    leaderboardBody.hidden = false
                    let leaderboardText = "Leaderboard:"
                    let leaderboardBodyText = ""

                    //Sorts all scores from low to high
                    //Capital S in score is not good programming but i'm too lazy to change it
                    data.sort((a,b) => a.Score - b.Score)

                    let max = 10

                    if(data.length <= 10){
                        max = data.length
                    }

                    for(let x=0; x<max; x++){
                        leaderboardBodyText += (`Name: ${data[x].Name} Score: ${data[x].Score} <br>`)
                    }

                    leaderboard.innerHTML = leaderboardText
                    leaderboardBody.innerHTML = leaderboardBodyText

                })
            }
        }
    })
}

function setText(body, b1, b2, b3=null, b4=null){
    bodyText.textContent = body
    button1.innerHTML = b1
    button2.innerHTML = b2
    if(b3){
        button3.innerHTML = b3
        button3.hidden = false
    }
    if(b4){
        button4.innerHTML = b4
        button4.hidden = false
    }
}

function failed(){
    card1 = null
    card2 = null
    card3 = null
    card4 = null

    cardImg1.src = "https://deckofcardsapi.com/static/img/back.png"
    cardImg2.src = "https://deckofcardsapi.com/static/img/back.png"
    cardImg3.src = "https://deckofcardsapi.com/static/img/back.png"
    cardImg4.src = "https://deckofcardsapi.com/static/img/back.png"

    button3.hidden = true
    button4.hidden = true

    drawnCards += 1
    cardCount = 0
    setText("Is the next card Red or Black?", "Red", "Black")
}

function redOrBlack(card, option){

    if(option==1){
        if(card["suit"] == "DIAMONDS" || card["suit"] == "HEARTS"){
    } else {
        failed()
        } 
    } else if(option==2){     
        if(card["suit"] == "SPADES" || card["suit"] == "CLUBS"){
        } else {
            failed()
        }
    }
}

function higherOrLower(card1, card2, option){
    if(option==1){
        //If the second card is not higher value than the first card 
        if(!(card2["value"] > card1["value"])){
            failed()
        }
    } else{
        if(!(card1["value"] > card2["value"])){
            failed()
        }        
    }
}

function insideOrOutside(card1, card2, card3, option){
    //User guessed the next card is inside the range of the first 2 cards

    //Swap cards if 2 is higher than 1
    if(card1["value"] > card2["value"]){
        [card1, card2] = [card2, card1]
    }

    if(option==1){

        if((card3["value"] < card1["value"] || card3["value"] > card2["value"])){
            failed()
        }

    //User guessed the next card is inside the range of the first 2 cards
    } else{
        if(!(card3["value"] < card1["value"] || card3["value"] > card2["value"])){
            failed()
        }     
    }    
}

function guessSuit(card, option){
    if(option==1){
        if(card["suit"] != "HEARTS"){
            failed()
        }
    } else if(option == 2){
        if(card["suit"] != "DIAMONDS"){
            failed()
        }        
    } else if(option == 3){
        if(card["suit"] != "SPADES"){
            failed()
        }
    } else if(option == 4){
        if(card["suit"] != "CLUBS"){
            failed()
        }
    }
}

function rideTheBus(){

    if(cardCount == 1){
        redOrBlack(card1, optionChosen)
    } else if(cardCount == 2){
        higherOrLower(card1, card2, optionChosen)
    } else if(cardCount == 3){
        insideOrOutside(card1, card2, card3, optionChosen)
    } else if(cardCount == 4){
        guessSuit(card4, optionChosen)
    }

}
