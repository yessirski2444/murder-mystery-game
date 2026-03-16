function generateResponse(npc, playerInput)
{

let responses = [

"I don't know anything about the murder.",

"I saw someone near the town hall that night.",

"You should talk to the bartender.",

"I was home all night.",

"I heard shouting near the river."

]

if(npc.id === murdererID)
{
responses.push("Why are you accusing me?")
}

return responses[Math.floor(Math.random()*responses.length)]

}