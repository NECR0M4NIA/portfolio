// DOM ELEMENTS //
const $main = document.querySelector('main');
const $startBtn = document.getElementById('start-btn');

document.addEventListener('DOMContentLoaded', () => {

})

function startGame() {
    $startBtn.addEventListener('click', () => {
        $startBtn.animate([
            { transform: 'scale(1)', transform: 'translateY(0)', opacity: 1},
            { transform: 'scale(0)', transform: 'translateY(368px)', opacity: 0 }
        ], {
            duration: 1250,
            fill: 'forwards',
            easing: 'ease-in-out'
        });
        setTimeout(() => {
            $startBtn.classList.add('hidden');
            $main.style.display = 'block';
            $main.animate([
                { opacity: 0 },
                { opacity: 1 }
            ], {
                duration: 1250,
                fill: 'forwards',
                easing: 'ease-in-out'
            });
        }, 1250);
    })
}

startGame();