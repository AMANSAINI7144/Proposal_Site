let noCount = 0;

function noClick(){

noCount++;

let msg = document.getElementById("msg");
let cry = document.getElementById("cryPopup");

/* Different messages */
if(noCount === 1){
    msg.innerText = "KYU??? 😭";
}
else if(noCount === 2){
    msg.innerText = "Maan jao na please 🥺";
}
else if(noCount === 3){
    msg.innerText = "Itna bhi kya gussa 😭";
}
else if(noCount === 4){
    msg.innerText = "Ek baar soch lo ❤️";
}
else{
    msg.innerText = `You rejected ${noCount} times 😭`;
}

/* Show Cry Emoji */
cry.classList.add("show");

/* Hide after 2 sec */
setTimeout(() => {
    cry.classList.remove("show");
}, 2000);

}

/* YES button */
function yesClick(){

document.body.innerHTML = `
<div style="padding-top:150px;">
<h1 style="font-size:70px;">YAYYY ❤️</h1>
<h2>See you on 7th May 🌹</h2>
<p>You made my day 🥹</p>
</div>
`;

}