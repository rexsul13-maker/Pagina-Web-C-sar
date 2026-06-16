function activarPlanB(elementoImagen) {
    console.warn("Detectadas restricciones de red. Aplicando bypass imperial...");
    elementoImagen.src = "https://drive.google.com/uc?export=view&id=1aWB60R__W7gm1vvx-slDOrpTZltOMZL1";
    
    elementoImagen.onerror = function() {
        this.src = "https://images.weserv.nl/?url=drive.google.com/uc?id=1aWB60R__W7gm1vvx-slDOrpTZltOMZL1";
        this.onerror = null;
    };
}

var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

var player, sonando = false;
function onYouTubeIframeAPIReady() {
    player = new YT.Player('contenedor-reproductor', {
        height: '0', width: '0', videoId: 'VkeLkuFzPfM', 
        playerVars: { 'autoplay': 0, 'controls': 0, 'loop': 1, 'playlist': 'VkeLkuFzPfM' }
    });
}

function alternarMarcha() {
    const textoBoton = document.getElementById('texto-marcha');
    if (!player) return;
    if (!sonando) { 
        player.playVideo(); 
        textoBoton.innerHTML = "Pausar Marcha de las Legiones"; 
        sonando = true; 
    } else { 
        player.pauseVideo(); 
        textoBoton.innerHTML = "Música: Marcha de las Legiones"; 
        sonando = false; 
    }
}

var yaSeHaEscuchado = false;
function reproducirSaludo() {
    const saludo = document.getElementById('audio-bienvenida');
    const botonSaludo = document.getElementById('boton-saludo');
    const textoSaludo = document.getElementById('texto-saludo');
    
    if (!yaSeHaEscuchado && saludo) {
        yaSeHaEscuchado = true;
        botonSaludo.disabled = true;
        textoSaludo.innerText = "Mensaje Reproducido";
        
        saludo.play().catch(e => {
            console.error("Fallo al reproducir el audio de GitHub:", e);
            botonSaludo.disabled = false;
            textoSaludo.innerText = "Escuchar Mensaje Imperial";
            yaSeHaEscuchado = false;
        });
    }
}

const textosImperiales = {
    1: {
        titulo: "I. El Linaje de Venus y la Resistencia",
        letra: "L",
        texto: "a historia de Cayo Julio César comienza no en un palacio, sino en la Subura, el barrio más denso y peligroso de Roma, en el año 100 a.C. Su familia, la Gens Iulia, era patricia pero carecía de la fortuna necesaria para dominar la política. Sin embargo, poseían algo más poderoso: un mito. Reclamaban descender de Iulo, hijo de Eneas, y por ende de la mismísima diosa Venus. Esta convicción de predestinación divina marcó el carácter de César desde su infancia.<br><br>Su juventud fue forjada por la guerra civil entre su tío Mario y el dictador Sila. Al negarse a repudiar a su esposa Cornelia para ganar el favor de Sila, César cometió su primer acto de audacia absoluta. Fue perseguido, se ocultó en los montes y estuvo a punto de ser ejecutado. Solo la intercesión de las Vírgenes Vestales logró que Sila le perdonara, aunque este último advirtió con tono profético: 'Cuidado, pues en este joven veo a muchos Marios'. César aprendió entonces que en Roma, el honor sin poder es una sentencia de muerte."
    },
    2: {
        titulo: "II. El Honor en el Egeo: Piratas y Retórica",
        letra: "E",
        texto: "n el 75 a.C., piratas cilicios capturaron a César mientras viajaba a Rodas para estudiar oratoria. Lejos de amedrentarse, exigió que subieran su rescate de 20 a 50 talentos, alegando que un hombre de su rango valía mucho más. Durante su cautiverio, les dictaba poemas y discursos, y si no se mostraban impresionados, los llamaba bárbaros. Les prometió volver y crucificarlos; los piratas reían ante su arrogancia. Semanas después de ser liberado, armó una flota personal, los cazó y cumplió su palabra. El honor para César era una deuda que siempre se pagaba con sangre."
    },
    3: {
        titulo: "III. El Pacto de los Titanes: El Triunvirato",
        letra: "E",
        texto: "l Primer Triunvirato (60 a.C.) fue la alianza secreta más poderosa de la antigüedad. César unió la fuerza militar de Pompeyo el Grande y la inmensa fortuna de Craso a su propio genio político. Durante su consulado, aplastó la oposición senatorial a través del apoyo popular y la intimidación física. Fue el año en que Roma dejó de ser gobernada por leyes para serlo por hombres. César obtuvo las provincias de las Galias, dándole la base para construir el ejército que finalmente lo llevaría a la cumbre del poder absoluto."
    },
    4: {
        titulo: "IV. Bellvm Gallicvm: Alesia y el Genio Militar",
        letra: "L",
        texto: "a conquista de las Galias (58-50 a.C.) no fue solo una campaña de expansión, sino la construcción de una leyenda personal. El punto culminante fue el asedio de Alesia en el 52 a.C. Vercingétorix había logrado unir a casi toda la Galia contra Roma.<br><br>César demostró ser el maestro supremo de la poliorcética. Construyó una línea de fortificación hacia adentro (circunvalación) para rendir a los sitiados, y otra hacia afuera (contravallación) para protegerse de los 250,000 galos que venían al rescate. Luchando en dos frentes simultáneos y apareciendo siempre donde la muralla flaqueaba, César logró lo imposible. Alesia marcó el fin de la Galia libre y el nacimiento de un general cuyas legiones ya no le juraban lealtad al State, sino a él personalmente."
    },
    5: {
        titulo: "V. El Paso del Rubicón: Alea Iacta Est",
        letra: "E",
        texto: "l 10 de enero del 49 a.C., César llegó al límite de su provincia. Cruzar el Rubicón con tropas era un acto de traición que lo condenaba a la death o a la gloria absoluta. 'Alea Iacta Est' (La suerte está echada). Su avance por Italia fue una demostración de velocidad táctica (*celeritas*) que dejó paralizado al Senado. No perseguía la destrucción, sino la legitimidad; por ello aplicó su famosa *Clementia*, perdonando a quienes deponían las armas, demostrando que la República era una cáscara vacía ante la voluntad de un líder decidido."
    },
    6: {
        titulo: "VI. Farsalia: El Duelo de los Gigantes",
        letra: "E",
        texto: "n el año 48 a.C., el destino de Roma se decidió en Tesalia. Pompeyo el Grande contaba con la superioridad numérica y el apoyo del Senado. Pero César contaba con la Legio X y veteranos curtidos en el infierno galo.<br><br>La genialidad táctica de César se manifestó al crear una cuarta línea de infantería oculta. Cuando la masiva caballería aristocrática de Pompeyo cargó, estos hombres surgieron con sus *pila* apuntando a los rostros de los nobles. El pánico se apoderó del ejército republicano. César, al ver la carnicería, pronunció con tristeza: 'Hoc voluerunt' (Ellos lo quisieron). Pompeyo huyó hacia Egipto, marcando el fin de la República oligárquica y el ascenso indiscutible del Dictador."
    },
    7: {
        titulo: "VII. El Sueño del Nilo y Cleopatra",
        letra: "E",
        texto: "n Egipto, César no solo encontró a Cleopatra, sino el modelo de la monarquía absoluta. Juntos recorrieron el Nilo en el *Thalamegos*, una nave palacio de proporciones colosales. Cleopatra le mostró cómo un gobernante podía ser visto como un dios vivo, lejos de las restricciones del Senado romano. César regresó a Roma con la visión de un imperio unificado, llevando consigo el germen de lo que más tarde sería el sistema imperial de su heredero Augusto, transformando la administración romana para siempre."
    },
    8: {
        titulo: "VIII. El Estado Juliano y la Revolución Económica",
        letra: "C",
        texto: "como Dictador Perpetuo, César rediseñó la realidad. Fue el primer gobernante romano en colocar su propia efigie en vida en un denario de plata. Esta era una herramienta de propaganda masiva: cada vez que un legionario recibía su paga, veía el rostro de César como el garante de la estabilidad. Sus reformas incluyeron el Calendario Juliano y la creación del Forum Iulium. Al construir un nuevo Foro y una nueva Curia, César desplazó el centro de poder desde el viejo Senado hacia sus propios monumentos dinásticos, creando un Estado centralizado y eficiente."
    },
    9: {
        titulo: "IX. Los Idus de Marzo: El Ocaso del Semidiós",
        letra: "E",
        texto: "l 15 de marzo del 44 a.C., la libertad de los aristócratas se vistió de traición. En el Teatro de Pompeyo, 60 conspiradores asesinaron a César con 23 puñaladas. Pensaron que matando al hombre salvaban la República, pero solo lograron deificarlo. El nombre 'César' pasó de ser un apellido familiar a convertirse en el título supremo de todos los emperadores venideros. Su muerte no restauró el viejo orden; simplemente encendió la mecha que terminaría de convertir a Roma en el mayor imperio que el mundo haya conocido jamás."
    }
};

function abrirTomo(id) {
    document.getElementById('pagina-inicio').style.display = 'none';
    document.getElementById('pagina-lectura').style.display = 'block';
    
    const tomo = textosImperiales[id];
    document.getElementById('titulo-capitulo').innerText = tomo.titulo;
    document.getElementById('cuerpo-contenido').innerHTML = `
        <span class="dropcap">${tomo.letra}</span>
        <p style="margin: 0; text-align: justify;">${tomo.texto}</p>
    `;
    window.scrollTo(0, 0);
}

function abrirGaleria() {
    document.getElementById('pagina-inicio').style.display = 'none';
    document.getElementById('pagina-lectura').style.display = 'block';
    
    document.getElementById('titulo-capitulo').innerText = "Monumenta Caesar";
    document.getElementById('cuerpo-contenido').innerHTML = `
        <div class="grid-visual">
            <div class="frame-imagen">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/C%C3%A9sar_%2813667960455%29.jpg/960px-C%C3%A9sar_%2813667960455%29.jpg" alt="Busto de César (Arlés)">
                <p><b>Bvsto de Arlés</b>Retrato de realismo arqueológico impecable. Muestra las facciones maduras del Dictador marcadas por las fatigas de las campañas militares de las Galias.</p>
            </div>
            <div class="frame-imagen">
                <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/27/45/ed/curia-julia.jpg?w=1200&h=-1&s=1" alt="Curia Iulia">
                <p><b>Cvria Ivlia</b>Sede monumental del Senado Romano en el Foro. Fue reconstruida bajo el mandato de César para centralizar el poder estatal en su propia dinastía.</p>
            </div>
            <div class="frame-imagen">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/S0484.4.jpg/330px-S0484.4.jpg" alt="Denario de Julio César">
                <p><b>Denarivs Imperial</b>Moneda de plata con la efigie de César portando la leyenda CAESAR DICT, utilizada como herramienta masiva de propaganda y legitimación económica.</p>
            </div>
            <div class="frame-imagen">
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/ae/Lionel_Royer_-_Vercingetorix_Throwing_down_His_Weapons_at_the_feet_of_Julius_Caesar.jpg" alt="Rendición de Vercingétorix">
                <p><b>Alesia: Vercingétorix</b>Célebre pintura histórica de Lionel Royer que inmortaliza el momento en que el líder galo arroja sus armas ante los pies de un imperturbable Julio César.</p>
            </div>
            <div class="frame-imagen">
                <img src="https://www.cienciahistorica.com/wp-content/uploads/2016/01/sitio-de-alesia-1280x720.png" alt="El Sitio de Alesia">
                <p><b>Obsidio Alesia (72 a.C.)</b>Ilustración detallada de los formidables sistemas de fortificación romana (circunvalación y contravallación) ideados por César para sitiar la plaza gala.</p>
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}

function volverAlInicio() {
    document.getElementById('pagina-lectura').style.display = 'none';
    document.getElementById('pagina-inicio').style.display = 'block';
    window.scrollTo(0, 0);
}