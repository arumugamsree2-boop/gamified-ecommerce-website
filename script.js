let points = 0

let products = [

{name:"iPhone 14", image:"https://source.unsplash.com/200x200/?iphone"},
{name:"Samsung Galaxy Phone", image:"https://source.unsplash.com/200x200/?samsung-phone"},
{name:"Dell Laptop", image:"https://source.unsplash.com/200x200/?dell-laptop"},
{name:"MacBook Pro", image:"https://source.unsplash.com/200x200/?macbook"},
{name:"Gaming Laptop", image:"https://source.unsplash.com/200x200/?gaming-laptop"},
{name:"Nike Shoes", image:"https://source.unsplash.com/200x200/?nike-shoes"},
{name:"Adidas Sneakers", image:"https://source.unsplash.com/200x200/?adidas-shoes"},
{name:"Running Shoes", image:"https://source.unsplash.com/200x200/?running-shoes"},
{name:"Sports Watch", image:"https://source.unsplash.com/200x200/?sports-watch"},
{name:"Smart Watch", image:"https://source.unsplash.com/200x200/?smartwatch"},
{name:"DSLR Camera", image:"https://source.unsplash.com/200x200/?dslr"},
{name:"Canon Camera", image:"https://source.unsplash.com/200x200/?canon-camera"},
{name:"Travel Backpack", image:"https://source.unsplash.com/200x200/?backpack"},
{name:"Leather Bag", image:"https://source.unsplash.com/200x200/?leather-bag"},
{name:"Gaming Keyboard", image:"https://source.unsplash.com/200x200/?gaming-keyboard"},
{name:"Mechanical Keyboard", image:"https://source.unsplash.com/200x200/?mechanical-keyboard"},
{name:"Gaming Mouse", image:"https://source.unsplash.com/200x200/?gaming-mouse"},
{name:"Wireless Mouse", image:"https://source.unsplash.com/200x200/?wireless-mouse"},
{name:"Bluetooth Headphones", image:"https://source.unsplash.com/200x200/?headphones"},
{name:"Wireless Earbuds", image:"https://source.unsplash.com/200x200/?earbuds"},
{name:"Bluetooth Speaker", image:"https://source.unsplash.com/200x200/?bluetooth-speaker"},
{name:"Smart TV", image:"https://source.unsplash.com/200x200/?smart-tv"},
{name:"LED Monitor", image:"https://source.unsplash.com/200x200/?computer-monitor"},
{name:"Tablet Device", image:"https://source.unsplash.com/200x200/?tablet"},
{name:"Gaming Controller", image:"https://source.unsplash.com/200x200/?gaming-controller"},
{name:"PlayStation Console", image:"https://source.unsplash.com/200x200/?playstation"},
{name:"Xbox Console", image:"https://source.unsplash.com/200x200/?xbox"},
{name:"Drone Camera", image:"https://source.unsplash.com/200x200/?drone"},
{name:"VR Headset", image:"https://source.unsplash.com/200x200/?vr-headset"},
{name:"Fitness Band", image:"https://source.unsplash.com/200x200/?fitness-band"},
{name:"Power Bank", image:"https://source.unsplash.com/200x200/?powerbank"},
{name:"Phone Charger", image:"https://source.unsplash.com/200x200/?phone-charger"},
{name:"USB Cable", image:"https://source.unsplash.com/200x200/?usb-cable"},
{name:"External Hard Drive", image:"https://source.unsplash.com/200x200/?external-hard-drive"},
{name:"SSD Drive", image:"https://source.unsplash.com/200x200/?ssd-drive"},
{name:"Router WiFi", image:"https://source.unsplash.com/200x200/?wifi-router"},
{name:"Smart Light", image:"https://source.unsplash.com/200x200/?smart-light"},
{name:"Office Chair", image:"https://source.unsplash.com/200x200/?office-chair"},
{name:"Gaming Chair", image:"https://source.unsplash.com/200x200/?gaming-chair"},
{name:"Desk Table", image:"https://source.unsplash.com/200x200/?office-desk"},
{name:"Water Bottle", image:"https://source.unsplash.com/200x200/?water-bottle"},
{name:"Coffee Mug", image:"https://source.unsplash.com/200x200/?coffee-mug"},
{name:"Notebook", image:"https://source.unsplash.com/200x200/?notebook"},
{name:"School Backpack", image:"https://source.unsplash.com/200x200/?school-bag"},
{name:"Travel Suitcase", image:"https://source.unsplash.com/200x200/?suitcase"},
{name:"Digital Clock", image:"https://source.unsplash.com/200x200/?digital-clock"},
{name:"Wall Clock", image:"https://source.unsplash.com/200x200/?wall-clock"},
{name:"Desk Lamp", image:"https://source.unsplash.com/200x200/?desk-lamp"},
{name:"Bluetooth Keyboard", image:"https://source.unsplash.com/200x200/?bluetooth-keyboard"},
{name:"Wireless Charger", image:"https://source.unsplash.com/200x200/?wireless-charger"}

]

function loadProducts(){

let container=document.getElementById("productList")

products.forEach(p=>{

let div=document.createElement("div")

div.className="product"

div.innerHTML=

`
<img src="${p.image}">
<h3>${p.name}</h3>
<button onclick="buy()">Buy</button>
`

container.appendChild(div)

})

}

loadProducts()


function searchProduct(){

let input=document.getElementById("search").value.toLowerCase()

let items=document.querySelectorAll(".product")

items.forEach(item=>{

let name=item.querySelector("h3").innerText.toLowerCase()

if(name.includes(input)){
item.style.display="block"
}
else{
item.style.display="none"
}

})

}

function buy(){

points+=10

document.getElementById("points").innerText=points

}


function spinWheel(){

let wheel=document.getElementById("wheel")

let deg=3600+Math.floor(Math.random()*360)

wheel.style.transform="rotate("+deg+"deg)"

setTimeout(()=>{

points+=20

document.getElementById("points").innerText=points

alert("You won 20 points 🎉")

},3000)

}