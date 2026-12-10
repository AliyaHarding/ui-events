/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...

// Stap 2: addEventListener
// scaleLink.addEventListener...

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...

// --------

// Zoek de link die naar #frontend verwijst.
let frontendLink = document.querySelector('a[href="#frontend"]')

// Voer scaleToggle uit wanneer iemand op de link klikt.
frontendLink.addEventListener('click', scaleToggle)

function scaleToggle(){
  // Voeg de CSS-klasse 'scale' toe als die ontbreekt, of verwijder die als ze aanwezig is.
  frontendLink.classList.toggle('scale')
}

// Verwijder de klasse na afloop, zodat de animatie opnieuw kan starten.
frontendLink.addEventListener('animationend', scaleToggle)

// --------

// Zoek de link die naar #and verwijst.
let andLink = document.querySelector('a[href="#and"]')

// Voer translateToggle uit wanneer iemand op de link klikt.
andLink.addEventListener('click', translateToggle)

function translateToggle(){
  // Voeg de CSS-klasse 'translate' toe als die ontbreekt, of verwijder die als ze aanwezig is.
  andLink.classList.toggle('translate')
}

// Verwijder de klasse na afloop, zodat de animatie opnieuw kan starten.
andLink.addEventListener('animationend', translateToggle)

// -------

// Zoek de link die naar #development verwijst.
let developmentLink = document.querySelector('a[href="#development"]')

// Voer shakeToggle uit wanneer iemand op de link klikt.
developmentLink.addEventListener('dblclick', shakeToggle)

function shakeToggle(){
  // Voeg de CSS-klasse 'shake' toe als die ontbreekt, of verwijder die als ze aanwezig is.
  developmentLink.classList.toggle('shake')
}

// Verwijder de klasse 'shake' na afloop van de animatie, zodat die bij de volgende klik opnieuw kan starten.
developmentLink.addEventListener('animationend', shakeToggle)

// -----------

// Zoek de link die naar #sprint-5 verwijst.
let sprint5Link = document.querySelector('a[href="#sprint-5"]')

// Voer focusToggle uit wanneer de link focus krijgt, bijvoorbeeld met Tab.
sprint5Link.addEventListener('click', focusToggle)

function focusToggle(){
  // Voeg de CSS-klasse 'focus' toe als die ontbreekt, of verwijder die als ze aanwezig is.
  sprint5Link.classList.toggle('focus')
}

// -----------

// Zoek de link die naar #fix verwijst.
let fixLink = document.querySelector('a[href="#fix"]')

// Voer changeFixText uit wanneer de muis op de link komt.
fixLink.addEventListener('mouseover', changeFixText)

function changeFixText(){
  // Vervang de zichtbare tekst van de link.
  fixLink.textContent = 'ALIYA!'
}

// -----------

// Zoek de link die naar #the verwijst.
let theLink = document.querySelector('a[href="#the"]')

// Start de draai-animatie wanneer de muis de link verlaat.
theLink.addEventListener('mouseout', rotateLink)

function rotateLink(){
  theLink.classList.add('rotate')
}

// Verwijder de klasse na afloop, zodat de animatie opnieuw kan starten.
theLink.addEventListener('animationend', rotateLink)

// -----------

// Zoek de link die naar #flow verwijst.
let flowLink = document.querySelector('a[href="#flow"]')

// Bij mousedown op de link voegt flipFlow de klasse 'flip' toe.
flowLink.addEventListener('mousedown', flipFlow)

function flipFlow(){
  flowLink.classList.add('flip')
}

// Bij mouseup verwijdert resetFlow de klasse 'flip', ook als de aanwijzer naast de link staat.
document.addEventListener('mouseup', resetFlow)

function resetFlow(){
  flowLink.classList.remove('flip')
}

// -----------

// Zoek de link die naar #user verwijst.
let userLink = document.querySelector('a[href="#user"]')

// Luister op de hele pagina naar het loslaten van een toets.
document.addEventListener('keyup', changeUserColor)

function changeUserColor(event){
  let letter = event.key.toLowerCase()

  // Geef de link een kleur bij de letters u, s, e en r.
  if (letter === 'u') {
    userLink.style.color = '#3f00ff' // Ultramarine
  }

  if (letter === 's') {
    userLink.style.color = 'skyblue'
  }

  if (letter === 'e') {
    userLink.style.color = '#50c878' // Emerald
  }

  if (letter === 'r') {
    userLink.style.color = 'red'
  }
}
