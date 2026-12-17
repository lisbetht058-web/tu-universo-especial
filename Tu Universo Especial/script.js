import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

// ======================================================
// MI UNIVERSO ESPECIAL
// SISTEMA SOLAR CINEMATOGRÁFICO 3D
// ======================================================

// ELEMENTOS DE INTERFAZ
const escenaElemento = document.getElementById("escena3D");
const bienvenida = document.getElementById("bienvenida");
const botonEntrar = document.getElementById("entrarUniverso");
const encabezado = document.getElementById("encabezado");
const ayuda = document.getElementById("ayuda");
const splash = document.getElementById("splash");
const splashEtiqueta = document.getElementById("splashEtiqueta");
const splashPlaneta = document.getElementById("splashPlaneta");
const splashTitulo = document.getElementById("splashTitulo");
const splashMensaje = document.getElementById("splashMensaje");
const botonVolver = document.getElementById("volverUniverso");
const botonMusica = document.getElementById("musica");
const textoMusica = document.getElementById("textoMusica");
const iconoMusica = document.getElementById("iconoMusica");
const cargando = document.getElementById("cargando");

// RUTAS DE TEXTURAS
const RUTA = "./assets/textures/";

// DEDICATORIAS ORIGINALES: CONSERVADAS
const mundos = [
  {
    nombre: "Mercurio",
    titulo: "Un pensamiento que siempre vuelve",
    mensaje: "Entre tantos pensamientos que recorren mi mente, siempre hay uno que lleva tu nombre. Apareces sin avisar y haces especial cualquier momento.",
    color: "#b9c2d0"
  },
  {
    nombre: "Venus",
    titulo: "Una magia inexplicable",
    mensaje: "Hay cosas que no necesitan explicación, como la magia que siento al pensar en ti. Eres esa casualidad bonita que quisiera conservar.",
    color: "#f5bd77"
  },
  {
    nombre: "Tierra",
    titulo: "Mi lugar favorito",
    mensaje: "No necesito conocer todos los rincones del universo para saber dónde quiero estar. Mi lugar favorito es aquel donde puedo compartir momentos contigo.",
    color: "#54bfff"
  },
  {
    nombre: "Marte",
    titulo: "Una aventura contigo",
    mensaje: "Si tuviera que recorrer mil galaxias, lo haría con una sonrisa si supiera que al final del camino podría encontrarte. Contigo, cada aventura vale la pena.",
    color: "#ff765e"
  },
  {
    nombre: "Júpiter",
    titulo: "Un sentimiento inmenso",
    mensaje: "Existen cosas que no caben en palabras, ni siquiera en el espacio más grande. Así de inmenso es el cariño que quiero regalarte.",
    color: "#e6bb91"
  },
  {
    nombre: "Saturno",
    titulo: "Momentos para siempre",
    mensaje: "Como los anillos que abrazan este planeta, hay recuerdos que quisiera mantener cerca de mí. Algunos momentos contigo merecen durar para siempre.",
    color: "#e6d09a"
  },
  {
    nombre: "Urano",
    titulo: "Nuevos colores",
    mensaje: "Llegaste para darle nuevos colores a mis días. Desde entonces, hasta las cosas más sencillas tienen una forma distinta y especial de brillar.",
    color: "#7ce9ed"
  },
  {
    nombre: "Neptuno",
    titulo: "Más cerca que las estrellas",
    mensaje: "Aunque existan distancias enormes y mundos desconocidos, hay personas que consiguen sentirse cerca. Tú eres una de esas personas extraordinarias.",
    color: "#568cff"
  },
  {
    nombre: "Plutón",
    titulo: "Una pequeña gran sorpresa",
    mensaje: "Quizás para el universo sea un mundo pequeño, pero aquí guarda una gran sorpresa. Porque hasta los lugares más pequeños pueden contener sentimientos inmensos.",
    color: "#c6a18c"
  }
];

// CONFIGURACIÓN DE LA ESCENA
const escena = new THREE.Scene();
escena.background = new THREE.Color(0x01030c);

const esMovil = window.innerWidth < 600;

const camara = new THREE.PerspectiveCamera(
  esMovil ? 58 : 52,
  window.innerWidth / window.innerHeight,
  0.1,
  400
);

camara.position.set(0, 39, 94);
camara.lookAt(0, 0, 0);

if (esMovil) {
  camara.position.set(0, 43, 105);
}

const renderizador = new THREE.WebGLRenderer({
  antialias: true,
  alpha: false,
  powerPreference: "high-performance"
});

renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
renderizador.setSize(window.innerWidth, window.innerHeight);
renderizador.outputColorSpace = THREE.SRGBColorSpace;
renderizador.toneMapping = THREE.ACESFilmicToneMapping;
renderizador.toneMappingExposure = 1.65;

escenaElemento.appendChild(renderizador.domElement);

// CONTROLES
const controles = new OrbitControls(camara, renderizador.domElement);

controles.enableDamping = true;
controles.dampingFactor = 0.045;
controles.enablePan = false;
controles.minDistance = 35;
controles.maxDistance = 150;
controles.rotateSpeed = 0.62;
controles.zoomSpeed = 0.7;
controles.target.set(0, 0, 0);

// ILUMINACIÓN
escena.add(new THREE.AmbientLight(0x91a8d5, 0.85));

const luzSolar = new THREE.PointLight(0xffd52c, 1500, 180, 1.15);
luzSolar.position.set(0, 0, 0);
escena.add(luzSolar);

const luzAzul = new THREE.PointLight(0x087cff, 260, 120);
luzAzul.position.set(-35, 18, 20);
escena.add(luzAzul);

const luzCeleste = new THREE.PointLight(0x24dcff, 260, 130);
luzCeleste.position.set(35, -12, -25);
escena.add(luzCeleste);

// CARGADOR DE TEXTURAS
const cargadorTexturas = new THREE.TextureLoader();

function cargarTextura(nombre, callback) {
  cargadorTexturas.load(
    RUTA + nombre,
    textura => {
      textura.colorSpace = THREE.SRGBColorSpace;
      textura.anisotropy = renderizador.capabilities.getMaxAnisotropy();
      callback(textura);
      console.log("Textura cargada:", nombre);
    },
    undefined,
    () => {
      console.error("No se pudo cargar:", RUTA + nombre);
    }
  );
}

// GENERADOR DE RESPLANDORES
function crearTexturaResplandor(colorCentro, colorExterior) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;

  const ctx = canvas.getContext("2d");
  const gradiente = ctx.createRadialGradient(128, 128, 3, 128, 128, 128);

  gradiente.addColorStop(0, colorCentro);
  gradiente.addColorStop(0.22, colorCentro);
  gradiente.addColorStop(0.55, colorExterior);
  gradiente.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = gradiente;
  ctx.fillRect(0, 0, 256, 256);

  const textura = new THREE.CanvasTexture(canvas);
  textura.colorSpace = THREE.SRGBColorSpace;

  return textura;
}

// FONDO GALÁCTICO ENVOLVENTE
function crearGalaxia() {
  const geometria = new THREE.SphereGeometry(185, 64, 48);

  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;

  const ctx = canvas.getContext("2d");

  const base = ctx.createLinearGradient(0, 0, 2048, 1024);
  base.addColorStop(0, "#01030c");
  base.addColorStop(0.5, "#071126");
  base.addColorStop(1, "#02030b");

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 2048, 1024);

  // Nebulosas principales
  const nebulosas = [
    [360, 350, 430, "rgba(15,75,190,0.38)"],
    [850, 450, 390, "rgba(0,160,220,0.30)"],
    [1300, 250, 450, "rgba(68,45,180,0.26)"],
    [1700, 700, 430, "rgba(0,115,210,0.28)"],
    [700, 850, 300, "rgba(15,190,220,0.18)"]
  ];

  nebulosas.forEach(([x, y, radio, color]) => {
    const g = ctx.createRadialGradient(x, y, 5, x, y, radio);
    g.addColorStop(0, color);
    g.addColorStop(0.45, color);
    g.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = g;
    ctx.fillRect(x - radio, y - radio, radio * 2, radio * 2);
  });

  // Filamentos galácticos
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 2048;
    const y = Math.random() * 1024;

    ctx.beginPath();
    ctx.ellipse(
      x,
      y,
      80 + Math.random() * 180,
      3 + Math.random() * 15,
      Math.random() * Math.PI,
      0,
      Math.PI * 2
    );

    ctx.strokeStyle = `rgba(65,160,255,${Math.random() * 0.07})`;
    ctx.lineWidth = 2 + Math.random() * 8;
    ctx.stroke();
  }

  const textura = new THREE.CanvasTexture(canvas);
  textura.colorSpace = THREE.SRGBColorSpace;

  const material = new THREE.MeshBasicMaterial({
    map: textura,
    side: THREE.BackSide,
    depthWrite: false
  });

  const galaxia = new THREE.Mesh(geometria, material);
  escena.add(galaxia);

  return galaxia;
}

const galaxia = crearGalaxia();

// CAMPO DE ESTRELLAS
function crearEstrellas() {
  const cantidad = 10000;
  const posiciones = new Float32Array(cantidad * 3);
  const colores = new Float32Array(cantidad * 3);

  for (let i = 0; i < cantidad; i++) {
    const radio = 65 + Math.random() * 105;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    posiciones[i * 3] = radio * Math.sin(phi) * Math.cos(theta);
    posiciones[i * 3 + 1] = radio * Math.cos(phi);
    posiciones[i * 3 + 2] = radio * Math.sin(phi) * Math.sin(theta);

    const tono = Math.random();

    if (tono < 0.45) {
      colores[i * 3] = 0.35;
      colores[i * 3 + 1] = 0.75;
      colores[i * 3 + 2] = 1;
    } else if (tono < 0.75) {
      colores[i * 3] = 0.72;
      colores[i * 3 + 1] = 0.83;
      colores[i * 3 + 2] = 1;
    } else {
      colores[i * 3] = 1;
      colores[i * 3 + 1] = 0.88;
      colores[i * 3 + 2] = 0.68;
    }
  }

  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute("position", new THREE.BufferAttribute(posiciones, 3));
  geometria.setAttribute("color", new THREE.BufferAttribute(colores, 3));

  const material = new THREE.PointsMaterial({
    size: 0.20,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    sizeAttenuation: true,
    depthWrite: false
  });

  const estrellas = new THREE.Points(geometria, material);
  escena.add(estrellas);

  return estrellas;
}

const estrellas = crearEstrellas();

// GRUPO PRINCIPAL
const sistema = new THREE.Group();
escena.add(sistema);

// ======================================================
// SOL CENTRAL
// ======================================================

const solGrupo = new THREE.Group();
sistema.add(solGrupo);

const geometriaSol = new THREE.SphereGeometry(4.25, 128, 128);

const materialSol = new THREE.MeshBasicMaterial({
  color: 0xffffff
});

const sol = new THREE.Mesh(geometriaSol, materialSol);
solGrupo.add(sol);

cargarTextura("sun.jpg", textura => {
  materialSol.map = textura;
  materialSol.needsUpdate = true;
});

// HALOS SOLARES
function crearHaloSol(radio, color, opacidad) {
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(radio, 96, 96),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: opacidad,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false
    })
  );

  solGrupo.add(halo);
  return halo;
}

const halosSol = [
  crearHaloSol(4.55, 0xffee45, 0.38),
  crearHaloSol(5.1, 0xffc51e, 0.27),
  crearHaloSol(5.9, 0xffa51b, 0.16),
  crearHaloSol(7.0, 0xff8c16, 0.09),
  crearHaloSol(8.5, 0xffb51f, 0.045)
];

// Resplandor solar externo
const spriteSol = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: crearTexturaResplandor(
      "rgba(255,245,125,0.95)",
      "rgba(255,170,0,0.18)"
    ),
    color: 0xffdb35,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })
);

spriteSol.scale.set(24, 24, 1);
solGrupo.add(spriteSol);

// Corona solar
const corona = new THREE.Mesh(
  new THREE.TorusGeometry(4.65, 0.10, 24, 220),
  new THREE.MeshBasicMaterial({
    color: 0xfff59b,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending
  })
);

corona.rotation.x = Math.PI / 2.5;
solGrupo.add(corona);

// SEGUNDA CORONA
const coronaExterior = new THREE.Mesh(
  new THREE.TorusGeometry(5.4, 0.035, 16, 220),
  new THREE.MeshBasicMaterial({
    color: 0xffb52c,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending
  })
);

coronaExterior.rotation.x = Math.PI / 2.5;
solGrupo.add(coronaExterior);

// ======================================================
// CONFIGURACIÓN DE LOS PLANETAS
// ======================================================

const configuracionPlanetas = [
  {
    nombre: "Mercurio",
    textura: "mercury.jpg",
    radio: 8,
    tamano: 0.85,
    velocidad: 0.19,
    angulo: 0.8,
    inclinacion: 0.04,
    excentricidad: 0.035,
    color: 0xa9b9ca
  },
  {
    nombre: "Venus",
    textura: "venus.jpg",
    radio: 12,
    tamano: 1.20,
    velocidad: 0.15,
    angulo: 2.1,
    inclinacion: 0.07,
    excentricidad: 0.025,
    color: 0xffd08a
  },
  {
    nombre: "Tierra",
    textura: "earth.jpg",
    radio: 16,
    tamano: 1.45,
    velocidad: 0.12,
    angulo: 3.8,
    inclinacion: 0.11,
    excentricidad: 0.035,
    color: 0x43caff
  },
  {
    nombre: "Marte",
    textura: "mars.jpg",
    radio: 20,
    tamano: 1.30,
    velocidad: 0.10,
    angulo: 5.0,
    inclinacion: 0.14,
    excentricidad: 0.045,
    color: 0xff765e
  },
  {
    nombre: "Júpiter",
    textura: "jupiter.jpg",
    radio: 24,
    tamano: 2.65,
    velocidad: 0.075,
    angulo: 1.5,
    inclinacion: 0.17,
    excentricidad: 0.025,
    color: 0xffc38d
  },
  {
    nombre: "Saturno",
    textura: "saturn.jpg",
    radio: 29,
    tamano: 2.25,
    velocidad: 0.060,
    angulo: 4.1,
    inclinacion: 0.20,
    excentricidad: 0.04,
    color: 0xf1d59b
  },
  {
    nombre: "Urano",
    textura: "uranus.jpg",
    radio: 34,
    tamano: 1.95,
    velocidad: 0.048,
    angulo: 2.7,
    inclinacion: 0.23,
    excentricidad: 0.025,
    color: 0x80efff
  },
  {
    nombre: "Neptuno",
    textura: "neptune.jpg",
    radio: 39,
    tamano: 1.90,
    velocidad: 0.039,
    angulo: 5.5,
    inclinacion: 0.26,
    excentricidad: 0.035,
    color: 0x528cff
  },
  {
    nombre: "Plutón",
    textura: "pluto.jpg",
    radio: 44,
    tamano: 1.10,
    velocidad: 0.030,
    angulo: 0.2,
    inclinacion: 0.31,
    excentricidad: 0.055,
    color: 0xd4a58b
  }
];

const planetas = [];
const objetosSeleccionables = [];

// ======================================================
// ÓRBITAS NEÓN AZUL Y CELESTE
// ======================================================

function crearOrbita(config, indice) {
  const radioX = config.radio;
  const radioZ = config.radio * (1 - config.excentricidad);

  const puntos = [];

  for (let i = 0; i <= 600; i++) {
    const angulo = (i / 600) * Math.PI * 2;

    puntos.push(
      new THREE.Vector3(
        Math.cos(angulo) * radioX,
        0,
        Math.sin(angulo) * radioZ
      )
    );
  }

  const curva = new THREE.CatmullRomCurve3(puntos, true);
  const grupo = new THREE.Group();

  function tubo(grosor, color, opacidad) {
    return new THREE.Mesh(
      new THREE.TubeGeometry(curva, 600, grosor, 8, true),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: opacidad,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
  }

  // Halo exterior difuminado
  grupo.add(tubo(0.30, 0x006cff, 0.055));

  // Halo azul profundo
  grupo.add(tubo(0.16, 0x087cff, 0.13));

  // Halo celeste
  grupo.add(tubo(0.075, 0x20bfff, 0.23));

  // Línea principal
  grupo.add(
    tubo(
      0.035,
      indice % 2 === 0 ? 0x46eaff : 0x168dff,
      0.92
    )
  );

  // Línea interior brillante
  grupo.add(tubo(0.012, 0xc2faff, 0.88));

  // Segunda línea orbital sutil
  grupo.add(tubo(0.008, 0x168dff, 0.55));

  grupo.rotation.x = config.inclinacion;
  grupo.rotation.z = config.inclinacion * 0.55;

  sistema.add(grupo);

  return grupo;
}

// ======================================================
// ATMÓSFERAS PLANETARIAS
// ======================================================

function crearAtmósfera(grupo, radio, color) {
  const atmosfera = new THREE.Mesh(
    new THREE.SphereGeometry(radio * 1.075, 64, 64),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.20,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false
    })
  );

  grupo.add(atmosfera);

  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(radio * 1.18, 64, 64),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.075,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false
    })
  );

  grupo.add(halo);

  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: crearTexturaResplandor(
        "rgba(110,210,255,0.24)",
        "rgba(20,110,255,0.06)"
      ),
      color,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );

  sprite.scale.set(radio * 4.5, radio * 4.5, 1);
  grupo.add(sprite);
}

// ======================================================
// ANILLOS DE SATURNO
// ======================================================

function crearAnillosSaturno(grupo, tamano) {
  const anillo = new THREE.Mesh(
    new THREE.RingGeometry(tamano * 1.35, tamano * 2.55, 180),
    new THREE.MeshStandardMaterial({
      color: 0xe0d0a7,
      emissive: 0x536f8d,
      emissiveIntensity: 0.22,
      roughness: 0.8,
      metalness: 0.15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.94
    })
  );

  anillo.rotation.x = Math.PI / 2.25;
  anillo.rotation.y = 0.16;
  grupo.add(anillo);

  const anilloExterior = new THREE.Mesh(
    new THREE.RingGeometry(tamano * 2.58, tamano * 2.72, 180),
    new THREE.MeshBasicMaterial({
      color: 0x72dcff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending
    })
  );

  anilloExterior.rotation.copy(anillo.rotation);
  grupo.add(anilloExterior);

  const anilloInterior = new THREE.Mesh(
    new THREE.RingGeometry(tamano * 1.08, tamano * 1.28, 180),
    new THREE.MeshBasicMaterial({
      color: 0xc5b58f,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.70
    })
  );

  anilloInterior.rotation.copy(anillo.rotation);
  grupo.add(anilloInterior);
}

// ======================================================
// CREACIÓN DE LOS NUEVE PLANETAS
// ======================================================

configuracionPlanetas.forEach((config, indice) => {
  crearOrbita(config, indice);

  const grupoOrbital = new THREE.Group();

  grupoOrbital.rotation.x = config.inclinacion;
  grupoOrbital.rotation.z = config.inclinacion * 0.55;

  sistema.add(grupoOrbital);

  const grupoPlaneta = new THREE.Group();
  grupoOrbital.add(grupoPlaneta);

  // Superficie del planeta
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.88,
    metalness: 0.01,
    emissive: new THREE.Color(config.color),
    emissiveIntensity: 0.035
  });

  const esfera = new THREE.Mesh(
    new THREE.SphereGeometry(config.tamano, 96, 96),
    material
  );

  grupoPlaneta.add(esfera);

  cargarTextura(config.textura, textura => {
    material.map = textura;
    material.needsUpdate = true;
  });

  // Atmósfera
  crearAtmósfera(grupoPlaneta, config.tamano, config.color);

  // Anillos
  if (config.nombre === "Saturno") {
    crearAnillosSaturno(grupoPlaneta, config.tamano);
  }

  // Posición inicial
  const x = Math.cos(config.angulo) * config.radio;

  const z =
    Math.sin(config.angulo) *
    config.radio *
    (1 - config.excentricidad);

  grupoPlaneta.position.set(x, 0, z);

  esfera.userData.indice = indice;
  esfera.userData.nombre = config.nombre;

  objetosSeleccionables.push(esfera);

  planetas.push({
    grupoOrbital,
    grupoPlaneta,
    esfera,
    velocidad: config.velocidad,
    radio: config.radio,
    excentricidad: config.excentricidad,
    angulo: config.angulo,
    indice
  });
});

// ======================================================
// SELECCIÓN DE PLANETAS
// ======================================================

const raycaster = new THREE.Raycaster();
const posicionPuntero = new THREE.Vector2();

let posicionInicio = null;
let universoActivo = false;

renderizador.domElement.addEventListener("pointerdown", evento => {
  posicionInicio = {
    x: evento.clientX,
    y: evento.clientY
  };
});

renderizador.domElement.addEventListener("pointerup", evento => {
  if (!universoActivo || !posicionInicio) return;

  const desplazamiento = Math.hypot(
    evento.clientX - posicionInicio.x,
    evento.clientY - posicionInicio.y
  );

  posicionInicio = null;

  if (desplazamiento > 9) return;

  const rect = renderizador.domElement.getBoundingClientRect();

  posicionPuntero.x =
    ((evento.clientX - rect.left) / rect.width) * 2 - 1;

  posicionPuntero.y =
    -((evento.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(posicionPuntero, camara);

  const intersecciones = raycaster.intersectObjects(
    objetosSeleccionables,
    false
  );

  if (intersecciones.length > 0) {
    const indice = intersecciones[0].object.userData.indice;
    mostrarSplash(indice);
  }
});

// ======================================================
// DEDICATORIAS
// ======================================================

function mostrarSplash(indice) {
  const mundo = mundos[indice];

  if (!mundo) return;

  splashEtiqueta.textContent =
    "MENSAJE DE " + mundo.nombre.toUpperCase();

  splashPlaneta.textContent = mundo.nombre;
  splashTitulo.textContent = mundo.titulo;
  splashMensaje.textContent = mundo.mensaje;

  splash.classList.add("visible");
  splash.setAttribute("aria-hidden", "false");

  const posicion = new THREE.Vector3();

  planetas[indice].grupoPlaneta.getWorldPosition(posicion);

  controles.target.copy(posicion);
}

function cerrarSplash() {
  splash.classList.remove("visible");
  splash.setAttribute("aria-hidden", "true");
  controles.target.set(0, 0, 0);
}

botonVolver.addEventListener("click", cerrarSplash);

// ======================================================
// ENTRADA AL UNIVERSO
// ======================================================

botonEntrar.addEventListener("click", () => {
  bienvenida.classList.add("oculta");

  escenaElemento.classList.add("visible");
  encabezado.classList.add("visible");
  ayuda.classList.add("visible");
  botonMusica.classList.add("visible");

  universoActivo = true;
  controles.enabled = true;
});

// ======================================================
// MÚSICA MP3 DE MI UNIVERSO ESPECIAL
// ======================================================

// Coloca tu archivo MP3 en:
// assets/music/universo.mp3

const musicaAudio = new Audio("./assets/music/universo.mp3");
musicaAudio.loop = true;
musicaAudio.volume = 0.28;
musicaAudio.preload = "auto";

let musicaActiva = false;
let reproduccionEnCurso = false;

function actualizarBotonMusica() {
  if (musicaActiva) {
    botonMusica.classList.add("activa");
    textoMusica.textContent = "PAUSAR MÚSICA";
    iconoMusica.textContent = "♫";
  } else {
    botonMusica.classList.remove("activa");
    textoMusica.textContent = "ACTIVAR MÚSICA";
    iconoMusica.textContent = "♫";
  }
}

async function iniciarMusica() {
  if (musicaActiva || reproduccionEnCurso) return;

  reproduccionEnCurso = true;

  try {
    await musicaAudio.play();
    musicaActiva = true;
    actualizarBotonMusica();
    console.log("Música MP3 iniciada correctamente.");
  } catch (error) {
    console.info(
      "El navegador bloqueó la reproducción automática. Se intentará al primer clic o toque."
    );
  } finally {
    reproduccionEnCurso = false;
  }
}

function detenerMusica() {
  musicaAudio.pause();
  musicaActiva = false;
  actualizarBotonMusica();
}

botonMusica.addEventListener("click", () => {
  if (musicaActiva) {
    detenerMusica();
  } else {
    iniciarMusica();
  }
});

// INTENTO DE REPRODUCCIÓN AUTOMÁTICA AL ABRIR LA PÁGINA
window.addEventListener("load", () => {
  iniciarMusica();
});

// SI EL NAVEGADOR BLOQUEA EL AUTOPLAY,
// SE INICIARÁ AL PRIMER CLIC, TOQUE O TECLA.
function activarMusicaEnPrimeraInteraccion() {
  iniciarMusica();

  window.removeEventListener(
    "pointerdown",
    activarMusicaEnPrimeraInteraccion
  );

  window.removeEventListener(
    "keydown",
    activarMusicaEnPrimeraInteraccion
  );
}

window.addEventListener(
  "pointerdown",
  activarMusicaEnPrimeraInteraccion,
  { once: true }
);

window.addEventListener(
  "keydown",
  activarMusicaEnPrimeraInteraccion,
  { once: true }
);

// ======================================================
// ANIMACIÓN
// ======================================================

const reloj = new THREE.Clock();

function animar() {
  requestAnimationFrame(animar);

  const delta = Math.min(reloj.getDelta(), 0.05);
  const tiempo = reloj.elapsedTime;

  // Rotación solar
  sol.rotation.y += delta * 0.12;
  corona.rotation.z += delta * 0.07;
  coronaExterior.rotation.z -= delta * 0.045;

  // Pulsación de halos
  halosSol.forEach((halo, i) => {
    halo.scale.setScalar(
      1 + Math.sin(tiempo * 1.2 + i) * 0.012
    );
  });

  spriteSol.material.opacity =
    0.75 + Math.sin(tiempo * 1.5) * 0.12;

  // Movimiento orbital
  planetas.forEach((planeta, indice) => {
    planeta.angulo += planeta.velocidad * delta;

    const x = Math.cos(planeta.angulo) * planeta.radio;

    const z =
      Math.sin(planeta.angulo) *
      planeta.radio *
      (1 - planeta.excentricidad);

    planeta.grupoPlaneta.position.set(x, 0, z);

    planeta.esfera.rotation.y += delta * (
      0.20 + indice * 0.025
    );
  });

  // Movimiento de galaxia y estrellas
  estrellas.rotation.y = tiempo * 0.002;
  galaxia.rotation.y = Math.sin(tiempo * 0.012) * 0.025;

  controles.update();
  renderizador.render(escena, camara);
}

animar();

// ======================================================
// RESPONSIVE
// ======================================================

window.addEventListener("resize", () => {
  const movil = window.innerWidth < 600;

  camara.aspect = window.innerWidth / window.innerHeight;

  if (movil) {
    camara.position.set(0, 43, 105);
    camara.fov = 58;
  } else {
    camara.position.set(0, 39, 94);
    camara.fov = 52;
  }

  camara.updateProjectionMatrix();

  renderizador.setSize(
    window.innerWidth,
    window.innerHeight
  );

  renderizador.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.8)
  );
});

// ======================================================
// CARGA FINAL
// ======================================================

window.addEventListener("load", () => {
  setTimeout(() => {
    cargando.classList.add("oculto");
  }, 900);
});

console.log("MI UNIVERSO ESPECIAL: universo cinematográfico 3D iniciado.");