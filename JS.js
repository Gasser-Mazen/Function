let players=[
["Ali",10],
["Sara",20],
["Mona",15],
["Omar",30]
]

function displayPlayers(){
    console.log("Players:")
    for(let i=0;i<players.length;i++){ 
        console.log(players[i][0]+"-"+players[i][1])
    }
}

function addPlayer([name,score]){
    players.push([name,score])
    console.log("Adding a new player:"+name)
}

function removePlayer(){
    players.pop()
    console.log("Removing last player")
}

displayPlayers()
addPlayer(["Nour",40])
displayPlayers()
removePlayer()
displayPlayers()