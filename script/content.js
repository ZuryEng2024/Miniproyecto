const imagenesSkills = [
    "./HTML5.png",
    "./LOGO CSS3.png",
    "./LOGO JAVAS.png",
    "./REACT.png",
    "./NEXT_REACT.png",
    "./LOGO JS.webp",
    "./LOGO TAILWIND.png",
    "./LOGO MONGO.png"
];

const contenedorLogos = document.getElementById('logos-container');
const divExperiencia = contenedorLogos.querySelector('experiencia');

imagenesSkills.forEach(ruta => {
    const divIcon = document.createElement('div');
    divIcon.classList.add('icons');
    const img = document.createElement('img');
    img.src = ruta;
    img.alt = "Skill Logo";     
    divIcon.appendChild(img);   
    contenedorLogos.insertBefore(divIcon, divExperiencia);
});

const additionalSkillsLogos = [
    "./LOGO BOOSTRAP.jpeg",
    "./LOGO REDUX.png",
    "./LOGO MUI.png",
    "./LOGO FIREBASE.jpeg",
    "./LOGO WPRDPRESS.jpeg",
    "./LOGO FRMOTION.png"
];

const addContainer = document.getElementById('additional-logos-container');

additionalSkillsLogos.forEach(ruta => {
    const iconDiv = document.createElement('div');
    iconDiv.classList.add('icons');

    const img = document.createElement('img');
    img.src = ruta;
    img.alt = "Additional Skill Logo";

    iconDiv.appendChild(img);
    addContainer.appendChild(iconDiv); 
});


const modes = document.getElementById('btnModes');

btnModes.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');    
    if (document.body.classList.contains('dark-mode')) {
        btnModes.textContent = '☀️ Modo claro';
    } else {
        btnModes.textContent = '🌙 Modo oscuro';
    }
});