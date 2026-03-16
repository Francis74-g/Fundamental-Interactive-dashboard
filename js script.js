//COUNTER
let count=0;
const countDisplay=document.getElementById("count");
document.getElementById("plus").addEventListener("click", () => {
count++;
countDisplay.textContent=count;
});
document.getElementById("minus").addEventListener("click", () => {
count--;
countDisplay.textContent=count;
});
document.getElementById("reset").addEventListener("click", () => {
count=0;
countDisplay.textContent=count;
});
//QUOTE GENERATOR
const quoteDisplay=document.getElementById("quoteText");
const quoteButton=document.getElementById("newQuote");
const quotes=[
    "The only way to do great work is to love what you do.",
    "Innovation distinguishes between a leader and a follower.",
    "Your time is limited, don't waste it living someone else's life.",
    "Don't be afraid to give up the good to go for the great.",
    "I have not failed. I've just found 10,000 ways that won't work.",
];  
quoteButton.addEventListener("click", () => {
    const randomIndex=Math.floor(Math.random() * quotes.length);
    quoteDisplay.textContent=quotes[randomIndex];
}); 



