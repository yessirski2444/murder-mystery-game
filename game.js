let scene
let camera
let renderer

let residents = []

let murdererID = null

function startGame()
{

scene = new THREE.Scene()

camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

renderer = new THREE.WebGLRenderer({
canvas:document.getElementById("gameCanvas")
})

renderer.setSize(window.innerWidth,window.innerHeight)

createTown()

createResidents()

pickMurderer()

animate()

}

function createTown()
{

let groundGeometry = new THREE.PlaneGeometry(100,100)
let groundMaterial = new THREE.MeshBasicMaterial({color:0x228B22})

let ground = new THREE.Mesh(groundGeometry,groundMaterial)

ground.rotation.x = -Math.PI/2

scene.add(ground)

camera.position.z = 20

}

function createResidents()
{

let names = [
"John","Maria","Liu","David","Sara",
"Ahmed","Carlos","Elena","Jacob","Priya",
"Kenji","Noah","Fatima","Lucas","Emma"
]

for(let i=0;i<15;i++)
{

let npc = {
id:i,
name:names[i],
age:Math.floor(Math.random()*50)+20,
personality:Math.random(),
}

let geometry = new THREE.BoxGeometry(1,2,1)
let material = new THREE.MeshBasicMaterial({color:0xffffff})

let mesh = new THREE.Mesh(geometry,material)

mesh.position.x = Math.random()*20-10
mesh.position.z = Math.random()*20-10

scene.add(mesh)

npc.mesh = mesh

residents.push(npc)

}

}

function pickMurderer()
{
murdererID = Math.floor(Math.random()*residents.length)
}

function talkToNPC(npc)
{

let playerInput = prompt("Ask something")

let response = generateResponse(npc,playerInput)

document.getElementById("dialogueBox").innerText =
npc.name + ": " + response

}

window.addEventListener("click",function()
{

let raycaster = new THREE.Raycaster()
let mouse = new THREE.Vector2()

mouse.x = (event.clientX/window.innerWidth)*2-1
mouse.y = -(event.clientY/window.innerHeight)*2+1

raycaster.setFromCamera(mouse,camera)

let intersects = raycaster.intersectObjects(scene.children)

if(intersects.length>0)
{

let object = intersects[0].object

let npc = residents.find(r => r.mesh === object)

if(npc)
{
talkToNPC(npc)
}

}

})

function animate()
{

requestAnimationFrame(animate)

renderer.render(scene,camera)

}