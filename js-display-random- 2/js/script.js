"use strict";

// Nu vil jeg lave en liste med mine quotes på dansk
const quotes = [
  "Jeg er jo bare mig – den ægte vare! - Sidney Lee",
  "Jeg er rock'n'roll fra top til tå! - Sidney Lee",
  "Jeg lever, som om hver dag er en fest! - Sidney Lee",
  "Jeg er ikke bare en person – jeg er et fænomen! - Sidney Lee",
  "Folk kan sige, hvad de vil – jeg er stadig kongen! - Sidney Lee",
  "Man skal aldrig gå ned på hårspray og selvtillid! - Sidney Lee",
  "Jeg har ikke brug for at spille en rolle – jeg er rollen. - Sidney Lee",
  "Jeg har altid været lidt af en legende i min egen verden. - Sidney Lee",
  "Folk kalder mig en realitystjerne – men jeg kalder det bare mit liv! - Sidney Lee",
  "Jeg er ikke arrogant – jeg er bare ærlig omkring, hvor fed jeg er. - Sidney Lee"
];

function getRandomQuote() {
  if (quotes.length === 0) return 'No quotes available';
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function displayRandomQuote() {
  const randomQuote = getRandomQuote();
  const el = document.getElementById('quotes');
  if (el) el.textContent = randomQuote;
}


const btn = document.getElementById('displayQuoteBtn');
if (btn) {
  btn.addEventListener('click', displayRandomQuote);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.getElementById('displayQuoteBtn');
    if (b) b.addEventListener('click', displayRandomQuote);
  });
}

