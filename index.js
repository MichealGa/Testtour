const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});

const closeMenuBtn = document.getElementById('close-menu');
closeMenuBtn.addEventListener('click', () => {
  menu.classList.remove('active');
});

document.querySelectorAll(".menu > ul > li").forEach(item => {
  item.addEventListener("click", () => {
    item.classList.toggle("open");
  });
});

const imageContainer = document.querySelector('.image-container');

const viewer = new PANOLENS.Viewer({
  container: imageContainer,
  autoRotate: true,
  autoRotateSpeed: 0.1,
  controlBar: false,
});

viewer.addEventListener('panolens-container-change', () => {
    // Clear the set of animated infospots for the old panorama
    animatedInfospots.clear();
});
// Multiple panoramas
const panoramas = [
  new PANOLENS.ImagePanorama("images/frontage.JPG"),
  new PANOLENS.ImagePanorama("images/lobby1.JPG"),
  new PANOLENS.ImagePanorama("images/elevator area.JPG"),
  new PANOLENS.ImagePanorama("images/2ndfloor lobby.JPG"),
  new PANOLENS.ImagePanorama("images/Play area.JPG"),
  new PANOLENS.ImagePanorama("images/IT lab.JPG"),
  new PANOLENS.ImagePanorama("images/chapel.JPG"),
  new PANOLENS.ImagePanorama("images/bulldog exchange.JPG"),
  new PANOLENS.ImagePanorama("images/hallway 3rdfloor.JPG"),
  new PANOLENS.ImagePanorama("images/hallway 4th floor.JPG"),
  new PANOLENS.ImagePanorama("images/Bar.JPG"),
  new PANOLENS.ImagePanorama("images/library.JPG"),
  new PANOLENS.ImagePanorama("images/no name.JPG"),
  new PANOLENS.ImagePanorama("images/restaurant.JPG"),
  new PANOLENS.ImagePanorama("images/Front office.JPG"),
  new PANOLENS.ImagePanorama("images/Travel counter.JPG"),
  new PANOLENS.ImagePanorama("images/Executive suite.JPG"),
  new PANOLENS.ImagePanorama("images/standard suite.JPG"),
  new PANOLENS.ImagePanorama("images/family suite.JPG"),
  new PANOLENS.ImagePanorama("images/kitchen.JPG"),
  new PANOLENS.ImagePanorama("images/demo kitchen.JPG"),
];

panoramas.forEach(pano => viewer.add(pano));
let currentIndex = 0;
viewer.setPanorama(panoramas[currentIndex]);

function setStartView(pano, x, y, z) {
  pano.addEventListener('enter', () => {
    viewer.tweenControlCenter(new THREE.Vector3(x, y, z), 0); // 0 = instant jump
  });
}

// Example start directions (adjust to your liking)
setStartView(panoramas[0], -5000, 0, 0);       // Scene 0 faces +X


// Next & Prev buttons
document.getElementById("next-scene").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % panoramas.length;
  viewer.setPanorama(panoramas[currentIndex]);
});

document.getElementById("prev-scene").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + panoramas.length) % panoramas.length;
  viewer.setPanorama(panoramas[currentIndex]);
});

// Menu navigation
document.querySelectorAll(".menu li[data-scene]").forEach((item) => {
  item.addEventListener("click", () => {
    const sceneIndex = parseInt(item.getAttribute("data-scene"));
    currentIndex = sceneIndex;
    viewer.setPanorama(panoramas[currentIndex]);
  });
});

// Landing page
const overlay = document.getElementById("instruction-overlay");
const menus = document.querySelector(".menu");

document.body.addEventListener("click", () => {
  if (overlay) {
    overlay.style.display = "none";
    menus.classList.add("active");
    viewer.OrbitControls.autoRotate = false;

    const currentPano = panoramas[currentIndex];
  if (currentPano) {
    viewer.tweenControlCenter(new THREE.Vector3(-5000, 0, 0), 0); 
    // change values per scene if needed
  }
  }
}, { once: true });

// Scene label
const sceneLabel = document.getElementById("scene-label");
const sceneNames = [
  "FRONTAGE",
  "LOBBY",
  "ELEVATOR AREA",
  "2ND FLOOR LOUNGE",
  "PLAY AREA",
  "IT LAB ROOM",
  "CHAPEL",
  "BULLDOG EXCHANGE",
  "3RD FLOOR HALLWAY",
  "4TH FLOOR. HALLWAY",
  "BAR",
  "LIBRARY",
  "CIRCUIT ROOM",
  "RESTAURANT",
  "FRONT OFFICE",
  "TRAVEL COUNTER",
  "EXECUTIVE SUITE",
  "STANDARD SUITE",
  "FAMILY SUITE",
  "HOT KITCHEN",
  "DEMO KITCHEN",
];

panoramas.forEach((pano, index) => {
  pano.addEventListener('enter', () => {
    if (sceneLabel) sceneLabel.textContent = sceneNames[index] || '';
  });
});

if (sceneLabel) sceneLabel.textContent = sceneNames[0];

// Loading screen
const loadingScreen = document.getElementById("loading-screen");
panoramas[0].addEventListener("load", () => {
  loadingScreen.style.display = "none";
});

// Detect touch screen
function isTouchDevice() {
  return ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
}

// Update instruction text based on device
document.addEventListener("DOMContentLoaded", () => {
  const instruction = document.getElementById("par");

  if (instruction) {
    if (isTouchDevice()) {
      instruction.textContent = "Swipe with one finger to look around. Pinch to zoom. Tap anywhere to continue.";
    } else {
      instruction.textContent = "Click and drag to look around. Use the navigation button below to change scenes. Click anywhere to continue.";
    }
  }
});
function styleAndAnimateInfospot(infospot) {
    // 1. Styling
    if (infospot && infospot.element) {
        infospot.element.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
        infospot.element.style.color = "white";
        infospot.element.style.padding = "10px";
        infospot.element.style.borderRadius = "5px";
        infospot.element.style.border = "1px solid white";
        infospot.element.style.whiteSpace = "nowrap";
        infospot.element.style.overflow = "hidden";
        infospot.element.style.display = 'none'; // Initially hidden
    }

    // 2. Conditional Hover Text Management (The Fix)
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    if (isTouchDevice) {
        // For touch screens, use a touch event to show the text
        infospot.addEventListener('touchstart', (event) => {
            // Prevent the tap from immediately triggering the panorama change
            event.stopImmediatePropagation();
            if (infospot.element) {
                infospot.element.style.display = 'block';
            }
        });
        
        // Use a listener on the viewer to hide the hover text on any other tap
        viewer.addEventListener('mousedown', () => {
            if (infospot.element) {
                infospot.element.style.display = 'none';
            }
        });

    } else {
        // For non-touch devices, use the standard hover events
        infospot.addEventListener('hoverenter', () => {
            if (infospot.element) {
                infospot.element.style.display = 'block';
            }
        });

        infospot.addEventListener('hoverleave', () => {
            if (infospot.element) {
                infospot.element.style.display = 'none';
            }
        });
    }

    // Ensure hover text is hidden when the panorama changes
    viewer.addEventListener('panolens-container-change', () => {
        if (infospot.element) {
            infospot.element.style.display = 'none';
        }
    });
}

const spot1 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot1.position.set(-7300, -400, -900);
spot1.addHoverText("LOBBY");
spot1.addEventListener("click", () => viewer.setPanorama(panoramas[1]));
panoramas[0].add(spot1);
styleAndAnimateInfospot(spot1);

const spot2 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot2.position.set(1500, -400, 4000);
spot2.addHoverText("FRONTAGE");
spot2.addEventListener("click", () => viewer.setPanorama(panoramas[0]));
panoramas[1].add(spot2);
styleAndAnimateInfospot(spot2);

const spot3 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot3.position.set(-7000, -400, 4000);
spot3.addHoverText("ELEVATOR AREA");
spot3.addEventListener("click", () => viewer.setPanorama(panoramas[2]));
panoramas[1].add(spot3);
styleAndAnimateInfospot(spot3);

const spot4 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot4.position.set(-6000, -500, -4000);
spot4.addHoverText("2NDFLR. LOUNGE");
spot4.addEventListener("click", () => viewer.setPanorama(panoramas[3]));
panoramas[2].add(spot4);
styleAndAnimateInfospot(spot4);

const spot5 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot5.position.set(-6000, -1400, 2500);
spot5.addHoverText("PLAY AREA");
spot5.addEventListener("click", () => viewer.setPanorama(panoramas[4]));
panoramas[2].add(spot5);
styleAndAnimateInfospot(spot5);

const spot6 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot6.position.set(-6000, -500, 2500);
spot6.addHoverText("4THFLR. HALLWAY");
spot6.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[2].add(spot6);
styleAndAnimateInfospot(spot6);

const spot7 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot7.position.set(-6000, -600, 500);
spot7.addHoverText("LOBBY");
spot7.addEventListener("click", () => viewer.setPanorama(panoramas[1]));
panoramas[2].add(spot7);
styleAndAnimateInfospot(spot7);

const spot8 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot8.position.set(-6000, -400, 500);
spot8.addHoverText("PLAY AREA");
spot8.addEventListener("click", () => viewer.setPanorama(panoramas[4]));
panoramas[3].add(spot8);
styleAndAnimateInfospot(spot8);

const spot9 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot9.position.set(-6000, -1000, -5000);
spot9.addHoverText("ELEVATOR AREA");
spot9.addEventListener("click", () => viewer.setPanorama(panoramas[2]));
panoramas[3].add(spot9);
styleAndAnimateInfospot(spot9);

const spot10 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot10.position.set(-6000, -400, 1150);
spot10.addHoverText("IT LAB ROOM");
spot10.addEventListener("click", () => viewer.setPanorama(panoramas[5]));
panoramas[4].add(spot10);
styleAndAnimateInfospot(spot10);

const spot11 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot11.position.set(-4000, -400, 8500);
spot11.addHoverText("PLAY AREA");
spot11.addEventListener("click", () => viewer.setPanorama(panoramas[4]));
panoramas[5].add(spot11);
styleAndAnimateInfospot(spot11);

const spot12 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot12.position.set(-5000, -400, 4500);
spot12.addHoverText("CHAPEL");
spot12.addEventListener("click", () => viewer.setPanorama(panoramas[6]));
panoramas[4].add(spot12);
styleAndAnimateInfospot(spot12);

const spot13 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot13.position.set(-5000, -400, 4000);
spot13.addHoverText("PLAY AREA");
spot13.addEventListener("click", () => viewer.setPanorama(panoramas[4]));
panoramas[6].add(spot13);
styleAndAnimateInfospot(spot13);

const spot14 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot14.position.set(6000, 200, -7900);
spot14.addHoverText("BULLDOG EXCHANGE");
spot14.addEventListener("click", () => viewer.setPanorama(panoramas[7]));
panoramas[4].add(spot14);
styleAndAnimateInfospot(spot14);

const spot15 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot15.position.set(-5500, -400, 5800);
spot15.addHoverText("4THFLR. HALLWAY");
spot15.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[4].add(spot15);
styleAndAnimateInfospot(spot15);

const spot16 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot16.position.set(-6000, -400, 7400);
spot16.addHoverText("2NDFLR. LOUNGE");
spot16.addEventListener("click", () => viewer.setPanorama(panoramas[3]));
panoramas[4].add(spot16);
styleAndAnimateInfospot(spot16);

const spot17 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot17.position.set(6000, 1000, -7900);
spot17.addHoverText("3RDFLR. HALLWAY");
spot17.addEventListener("click", () => viewer.setPanorama(panoramas[8]));
panoramas[4].add(spot17);
styleAndAnimateInfospot(spot17);

const spot18 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
spot18.position.set(-4000, -400, 1000);
spot18.addHoverText("PLAY AREA");
spot18.addEventListener("click", () => viewer.setPanorama(panoramas[4]));
panoramas[7].add(spot18);
styleAndAnimateInfospot(spot18);

const spot19 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot19.position.set(-300, -400, -8000);
spot19.addHoverText("PLAY AREA");
spot19.addEventListener("click", () => viewer.setPanorama(panoramas[4]));
panoramas[8].add(spot19);
styleAndAnimateInfospot(spot19);

const spot20 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
spot20.position.set(-4000, -400, -700);
spot20.addHoverText("RESTAURANT");
spot20.addEventListener("click", () => viewer.setPanorama(panoramas[13]));
panoramas[9].add(spot20);
styleAndAnimateInfospot(spot20);

const spot21 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot21.position.set(-4000, -400, -500);
spot21.addHoverText("4THFLR. HALLWAY");
spot21.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[13].add(spot21);
styleAndAnimateInfospot(spot21);

const spot22 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot22.position.set(5000, 400, -2500);
spot22.addHoverText("BAR");
spot22.addEventListener("click", () => viewer.setPanorama(panoramas[10]));
panoramas[9].add(spot22);
styleAndAnimateInfospot(spot22);

const spot23 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot23.position.set(2000, 400, 8000);
spot23.addHoverText("4THFLR. HALLWAY");
spot23.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[10].add(spot23);
styleAndAnimateInfospot(spot23);

const spot24 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot24.position.set(-1600, -100, -6800);
spot24.addHoverText("LIBRARY");
spot24.addEventListener("click", () => viewer.setPanorama(panoramas[11]));
panoramas[9].add(spot24);
styleAndAnimateInfospot(spot24);

const spot25 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot25.position.set(-5000, -400, -1000);
spot25.addHoverText("4THFLR. HALLWAY");
spot25.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[11].add(spot25);
styleAndAnimateInfospot(spot25);

const spot26 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot26.position.set(6000, 300, -100);
spot26.addHoverText("CIRCUIT ROOM");
spot26.addEventListener("click", () => viewer.setPanorama(panoramas[12]));
panoramas[8].add(spot26);
styleAndAnimateInfospot(spot26);

const spot27 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot27.position.set(-5900, -300, 100);
spot27.addHoverText("3RDFLR. HALLWAY");
spot27.addEventListener("click", () => viewer.setPanorama(panoramas[8]));
panoramas[12].add(spot27);
styleAndAnimateInfospot(spot27);


const spot28 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot28.position.set(5000, 300, 900);
spot28.addHoverText("4THFLR. HALLWAY");
spot28.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[8].add(spot28);
styleAndAnimateInfospot(spot28);

const spot29 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
spot29.position.set(-4000, -400, 1300);
spot29.addHoverText("EXECUTIVE SUITE");
spot29.addEventListener("click", () => viewer.setPanorama(panoramas[16]));
panoramas[9].add(spot29);
styleAndAnimateInfospot(spot29);

const spot30 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
spot30.position.set(-4000, -400, 1700);
spot30.addHoverText("STANDARD SUITE");
spot30.addEventListener("click", () => viewer.setPanorama(panoramas[17]));
panoramas[9].add(spot30);
styleAndAnimateInfospot(spot30);

const spot31 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
spot31.position.set(-4000, -400, -100);
spot31.addHoverText("HOT KITCHEN");
spot31.addEventListener("click", () => viewer.setPanorama(panoramas[19]));
panoramas[9].add(spot31);
styleAndAnimateInfospot(spot31);

const spot32 = new PANOLENS.Infospot(200, PANOLENS.DataImage.Info);
spot32.position.set(3500, 100, -1000);
spot32.addHoverText("FRONT OFFICE");
spot32.addEventListener("click", () => viewer.setPanorama(panoramas[14]));
panoramas[9].add(spot32);
styleAndAnimateInfospot(spot32);

const spot33 = new PANOLENS.Infospot(200, PANOLENS.DataImage.Info);
spot33.position.set(3500, 100, -700);
spot33.addHoverText("TRAVEL COUNTER");
spot33.addEventListener("click", () => viewer.setPanorama(panoramas[15]));
panoramas[9].add(spot33);
styleAndAnimateInfospot(spot33);

const spot34 = new PANOLENS.Infospot(200, PANOLENS.DataImage.Info);
spot34.position.set(3500, 100, 100);
spot34.addHoverText("DEMO KITCHEN");
spot34.addEventListener("click", () => viewer.setPanorama(panoramas[20]));
panoramas[9].add(spot34);
styleAndAnimateInfospot(spot34);

const spot35 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot35.position.set(3500, 100, 1500);
spot35.addHoverText("FAMILY SUITE");
spot35.addEventListener("click", () => viewer.setPanorama(panoramas[18]));
panoramas[9].add(spot35);
styleAndAnimateInfospot(spot35);

const spot36 = new PANOLENS.Infospot(500, PANOLENS.DataImage.Info);
spot36.position.set(-1200, -100, -8000);
spot36.addHoverText("3RDFLR. HALLWAY");
spot36.addEventListener("click", () => viewer.setPanorama(panoramas[8]));
panoramas[9].add(spot36);
styleAndAnimateInfospot(spot36);

const spot37 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot37.position.set(-1000, -400, 7300);
spot37.addHoverText("4THFLR. HALLWAY");
spot37.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[16].add(spot37);
styleAndAnimateInfospot(spot37);

const spot38 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot38.position.set(-500, -400, 7300);
spot38.addHoverText("4THFLR. HALLWAY");
spot38.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[17].add(spot38);
styleAndAnimateInfospot(spot38);

const spot39 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot39.position.set(-200, -400, 7300);
spot39.addHoverText("4THFLR. HALLWAY");
spot39.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[18].add(spot39);
styleAndAnimateInfospot(spot39);

const spot40 = new PANOLENS.Infospot(700, PANOLENS.DataImage.Info);
spot40.position.set(7000, -400, 4000);
spot40.addHoverText("4THFLR. HALLWAY");
spot40.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[14].add(spot40);
styleAndAnimateInfospot(spot40);

const spot41 = new PANOLENS.Infospot(1000, PANOLENS.DataImage.Info);
spot41.position.set(-5000, -400, -7000);
spot41.addHoverText("4THFLR. HALLWAY");
spot41.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[15].add(spot41);
styleAndAnimateInfospot(spot41);

const spot42 = new PANOLENS.Infospot(1000, PANOLENS.DataImage.Info);
spot42.position.set(-10, -400, 8000);
spot42.addHoverText("4THFLR. HALLWAY");
spot42.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[19].add(spot42);
styleAndAnimateInfospot(spot42);

const spot43 = new PANOLENS.Infospot(1000, PANOLENS.DataImage.Info);
spot43.position.set(6000, -400, 5000);
spot43.addHoverText("4THFLR. HALLWAY");
spot43.addEventListener("click", () => viewer.setPanorama(panoramas[9]));
panoramas[20].add(spot43);

styleAndAnimateInfospot(spot43);
