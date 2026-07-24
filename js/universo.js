const scene = new THREE.Scene();

scene.fog = new THREE.FogExp2(0x000000,0.0008);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth/window.innerHeight,
    0.1,
    1000
);

camera.position.z = 70;

const renderer = new THREE.WebGLRenderer({
    antialias:true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.setPixelRatio(window.devicePixelRatio);

document
.getElementById("container")
.appendChild(renderer.domElement);

/* ===================================
   LUCES
=================================== */

const ambient = new THREE.AmbientLight(
    0xffffff,
    1
);

scene.add(ambient);

const pointLight = new THREE.PointLight(
    0xff69b4,
    10,
    300
);

pointLight.position.set(0,0,30);

scene.add(pointLight);

/* ===================================
   GALAXIA
=================================== */

const galaxyGeometry =
new THREE.BufferGeometry();

const count = 15000;

const positions =
new Float32Array(count*3);

for(let i=0;i<count;i++){

    const radius =
    Math.random()*80;

    const angle =
    radius*0.25;

    const spin =
    Math.random()*3;

    positions[i*3] =
    Math.cos(angle+spin)*
    radius;

    positions[i*3+1] =
    (Math.random()-0.5)*15;

    positions[i*3+2] =
    Math.sin(angle+spin)*
    radius;
}

galaxyGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
        positions,
        3
    )
);

const galaxyMaterial =
new THREE.PointsMaterial({

    color:0xff66cc,

    size:0.25,

    transparent:true,

    opacity:0.9
});

const galaxy =
new THREE.Points(
    galaxyGeometry,
    galaxyMaterial
);

scene.add(galaxy);

/* ===================================
   ESTRELLAS
=================================== */

const starsGeometry =
new THREE.BufferGeometry();

const starCount = 5000;

const starPositions =
new Float32Array(starCount*3);

for(let i=0;i<starCount;i++){

    starPositions[i*3] =
    (Math.random()-0.5)*500;

    starPositions[i*3+1] =
    (Math.random()-0.5)*500;

    starPositions[i*3+2] =
    (Math.random()-0.5)*500;
}

starsGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
        starPositions,
        3
    )
);

const starsMaterial =
new THREE.PointsMaterial({

    color:0xffffff,

    size:0.6
});

const stars =
new THREE.Points(
    starsGeometry,
    starsMaterial
);

scene.add(stars);

/* ===================================
   CORAZÓN 3D
=================================== */

const heartShape =
new THREE.Shape();

heartShape.moveTo(0,0);

heartShape.bezierCurveTo(
    0,0,
    -8,-8,
    -15,0
);

heartShape.bezierCurveTo(
    -25,15,
    -10,35,
    0,45
);

heartShape.bezierCurveTo(
    10,35,
    25,15,
    15,0
);

heartShape.bezierCurveTo(
    8,-8,
    0,0,
    0,0
);

const extrudeSettings = {

    depth:8,

    bevelEnabled:true,

    bevelSegments:5,

    steps:2,

    bevelSize:2,

    bevelThickness:2
};

const heartGeometry =
new THREE.ExtrudeGeometry(
    heartShape,
    extrudeSettings
);

const heartMaterial =
new THREE.MeshPhysicalMaterial({

    color:0xff4da6,

    emissive:0xff1493,

    emissiveIntensity:2,

    metalness:0.3,

    roughness:0.2
});

const heart =
new THREE.Mesh(
    heartGeometry,
    heartMaterial
);

heart.scale.set(
    0.5,
    0.5,
    0.5
);

heart.rotation.x =
Math.PI;

heart.position.y = 10;

scene.add(heart);

/* ===================================
   AURA ROSADA
=================================== */

const glowGeometry =
new THREE.SphereGeometry(
    20,
    32,
    32
);

const glowMaterial =
new THREE.MeshBasicMaterial({

    color:0xff69b4,

    transparent:true,

    opacity:0.08
});

const glow =
new THREE.Mesh(
    glowGeometry,
    glowMaterial
);

scene.add(glow);

/* ===================================
   ANIMACIÓN
=================================== */

function animate(){

    requestAnimationFrame(
        animate
    );

    galaxy.rotation.y += 0.0015;

    galaxy.rotation.z += 0.0004;

    stars.rotation.y += 0.0002;

    heart.rotation.y += 0.01;

    glow.rotation.y += 0.003;

    const pulse =
    1 +
    Math.sin(
        Date.now()*0.003
    )*0.08;

    heart.scale.set(
        0.5*pulse,
        0.5*pulse,
        0.5*pulse
    );

    camera.position.x =
    Math.sin(
        Date.now()*0.0002
    )*10;

    camera.lookAt(
        scene.position
    );

    renderer.render(
        scene,
        camera
    );
}

animate();

/* ===================================
   RESPONSIVE
=================================== */

window.addEventListener(
'resize',
()=>{

    camera.aspect =
    window.innerWidth/
    window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});