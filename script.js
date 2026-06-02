// =========================
// EAGLE NOIR SCRIPT
// =========================

// WATCH SELECTION

const watchInputs =
document.querySelectorAll('input[name="watch"]');

watchInputs.forEach(input => {

    input.addEventListener('change', () => {

        document
        .querySelectorAll('input[name="watch"]')
        .forEach(item => {

            item
            .closest('.product-card')
            .classList
            .remove('selected');

        });

        input
        .closest('.product-card')
        .classList
        .add('selected');

        document
        .getElementById('selectedWatch')
        .textContent = input.value;

    });

});

// PERFUME SELECTION

const perfumeInputs =
document.querySelectorAll('input[name="perfume"]');

perfumeInputs.forEach(input => {

    input.addEventListener('change', () => {

        document
        .querySelectorAll('input[name="perfume"]')
        .forEach(item => {

            item
            .closest('.product-card')
            .classList
            .remove('selected');

        });

        input
        .closest('.product-card')
        .classList
        .add('selected');

        document
        .getElementById('selectedPerfume')
        .textContent = input.value;

    });

});

// =========================
// COUNTDOWN
// =========================

let totalSeconds = 86399;

function updateCountdown() {

    const hours =
    Math.floor(totalSeconds / 3600);

    const minutes =
    Math.floor(
    (totalSeconds % 3600) / 60
    );

    const seconds =
    totalSeconds % 60;

    document
    .getElementById('countdown')
    .textContent =

    String(hours).padStart(2,'0')
    + ':'
    +
    String(minutes).padStart(2,'0')
    + ':'
    +
    String(seconds).padStart(2,'0');

    if(totalSeconds > 0){

        totalSeconds--;

    }

}

updateCountdown();

setInterval(updateCountdown,1000);

// =========================
// SCROLL ANIMATION
// =========================

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add('show');

}

});

},

{
threshold:0.15
}

);

document
.querySelectorAll(
'.product-card,.feature-card,.summary-card,.order-card'
)
.forEach(el=>{

el.classList.add('hidden');

observer.observe(el);

});

// =========================
// PARALLAX HERO IMAGE
// =========================

const heroImage =
document.querySelector('.hero-image img');

window.addEventListener('mousemove',(e)=>{

if(!heroImage) return;

const x =
(window.innerWidth / 2 - e.clientX) / 40;

const y =
(window.innerHeight / 2 - e.clientY) / 40;

heroImage.style.transform =
`translate(${x}px, ${y}px)`;

});

// =========================
// SMOOTH CARD CLICK
// =========================

document
.querySelectorAll('.product-card')
.forEach(card=>{

card.addEventListener('click',()=>{

card.style.transform =
'translateY(-10px) scale(1.03)';

setTimeout(()=>{

card.style.transform='';

},200);

});

});