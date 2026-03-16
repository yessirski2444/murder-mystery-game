let currentSaveSlot = null

function newGame()
{
document.getElementById("menu").style.display="none"
document.getElementById("gameUI").style.display="block"

startGame()
}

function saveGame()
{
let saveData =
{
townResidents: residents,
murderer: murdererID
}

localStorage.setItem("murderTown_save_"+currentSaveSlot,JSON.stringify(saveData))
}

function loadGame(slot)
{
let save = localStorage.getItem("murderTown_save_"+slot)

if(save)
{
let data = JSON.parse(save)

residents = data.townResidents
murdererID = data.murderer

}

currentSaveSlot = slot

document.getElementById("menu").style.display="none"
document.getElementById("gameUI").style.display="block"

startGame()
}