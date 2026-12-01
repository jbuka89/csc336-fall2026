async function getDeck() {
    let response = await fetch("https://deckofcardsapi.com/api/deck/new/draw/?count=2");
    let json = await response.json();  
    return json;
}

async function drawCard(id, count=1) {
    let response = await fetch(`https://deckofcardsapi.com/api/deck/${id}/draw/?count=${count}`);
    let json = await response.json();  
    return json;
}

const deck = await getDeck()
console.log(deck)
console.log("Hello")

//console.log(drawCard(deck.))
