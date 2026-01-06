// Skill bar animation 
const skillBars =
document.querySelectorAll('.skill-bar');
window.addEventListener('scroll',()=> {
    const triggerBottom = window.innerHeight / 5 * 4;
    skillBars.forEach(bar => {
        const barTop = bar.getBoundingClientRect().top;
        if(barTop < triggerBottom){
            bar.style.width = bar.dataset.percent;
        }
    });
});

//Read more Toggle 
const readMoreBtn = document.getElementById('readMoreBtn');
const moreText = document.getElementById('more');
const dots  =
document.getElementById('dots');
readMoreBtn.addEventListener('click',() => {
    if (moreText.style.display==='inline'){
        moreText.style.display = 'none';
        readMoreBtn.textContent = 'Read More ';
    } else {
        moreText.style.display= 'inline ';
        dots.style.display= 'none';
        readMoreBtn.textContent='Read Less';
    }
})

// project modal
const modal = document.getElementById('modal');
const modalTitle =
document.getElementById('modal-title ');
const modalDescription = 
document.getElementById('modal-description');

function openModal(title, desc) {
    modalTitle.textContent =title;
    modalDescription.textContent = desc;
    modal.style.disply = 'flex';

}
function closeModal(){
    modal.style.display = 'none';
}
// Contact form  =
document.getElementById('contactForm');
formm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent! Thanks you');
    form.reset();
});
