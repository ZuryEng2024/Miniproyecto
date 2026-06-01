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

// 2. Seleccionamos el contenedor y el bloque de experiencia que no queremos alterar
const contenedorLogos = document.getElementById('logos-container');
const divExperiencia = contenedorLogos.querySelector('.experiencia');

// 3. Iteramos el array para crear la estructura de cada logo
imagenesSkills.forEach(ruta => {
    // Creamos el <div class="icons">
    const divIcon = document.createElement('div');
    divIcon.classList.add('icons');

    // Creamos la etiqueta <img>
    const img = document.createElement('img');
    img.src = ruta;
    img.alt = "Skill Logo"; // Buena práctica para SEO y accesibilidad

    // Metemos la imagen dentro de su div
    divIcon.appendChild(img);

    // Lo metemos en el contenedor, justo ANTES del div de experiencia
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

// 2. Seleccionamos el nuevo contenedor
const addContainer = document.getElementById('additional-logos-container');

// 3. Recorremos el array e inyectamos los elementos
additionalSkillsLogos.forEach(ruta => {
    const iconDiv = document.createElement('div');
    iconDiv.classList.add('icons');

    const img = document.createElement('img');
    img.src = ruta;
    img.alt = "Additional Skill Logo";

    iconDiv.appendChild(img);
    addContainer.appendChild(iconDiv); // Aquí usamos appendChild directo porque no hay div de experiencia al final
});