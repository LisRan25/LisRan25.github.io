// JavaScript source code
const PROJECTS = [
    {
        title: "Operation PET - Professional Project",
        category: "Projects",
        thumbnail: "images/Operation Pet/OperationPetLogo.gif",
        gifs: ["images/Operation Pet/OperationPet-MagGun.gif",
            "images/Operation Pet/OperationPet-PistolShrimp.gif",
            "images/Operation Pet/OperationPet-MultiStoryPrompt.gif",
            "images/Operation Pet/OperationPet-SingleStoryPrompt.gif",
            "images/Operation Pet/OperationPet-GeneratorLever.gif"
        ],
        captions: ["Magnet Gun in use",
            "Pistol Shrimp enemy with warning lights and death effects",
            "Multi-Prompt Story Prompt",
            "Single-Prompt Story Prompt",
            "Generator Lever in use"
        ],
        link: "https://eldritch-outlaws.itch.io/operation-pet",
        artGradient: "linear-gradient(135deg,#2b3350,#182034)",
        blurb: "3D puzzle platformer with physics puzzles built in Unreal for a Professional Project module.",
        contribution: "I was responsible for the Magnet Gun the games main mechanic and all of it's systems as well as the pistol shrimp enemy, story prompts, generator functionality, post processing, implemented all character models and animations made by artists.",
        role: "Programmer, Team",
        tags: ["Unreal", " C++/Blueprints", " University"],
    },
    {
        title: "Cursed Inspector",
        category: "Projects",
        thumbnail: "images/Cursed/CursedLogo.png",
        gifs: ["images/Cursed/CursedGif1.gif",
            "images/Cursed/CursedGif2.gif",
        ],
        captions: ["Player walks into the room, highlights selected object",
            "Player approaches object"
        ],
        link: "https://cursed-games-abrty.itch.io/cursed-inspector",
        blurb: "An audio driven game built in Unity with a focus on visually impaired players, for the Accessibili-Tay jam.",
        contribution: "I made the player traversal, selection highlights and the audio manager.",
        role: "Solo",
        tags: ["Unity", " C#", " Game Jam"],
    },
    {
        title: "Quick Hack Conversion",
        category: "Projects",
        thumbnail: "images/Quick Hack Conversion/QuickhackThumb.png",
        gifs: ["images/Quick Hack Conversion/QuickHack-Zoom.gif",
            "images/Quick Hack Conversion/QuickHack-OverheatDistract.gif",
            "images/Quick Hack Conversion/QuickHack-ShortCircuitSuicide.gif"
        ],
        captions: ["Opening the Hack Mode/Zooming function",
            "The Overheat and Distract hacks",
            "The Short Circuit and Suicide hacks"
        ],
        link: "https://lisran25.itch.io/cyberpunk-quickhack-system-unity-conversion",
        blurb: "A Unity Conversion of an Unreal Engine project done for a uni Gameplay Programming module.",
        contribution: "I converted all of the systems from the original Unreal version of the project to Unity. This was to get experience converting projects between engines and it served as an oppertunity to improve upon the systems modularity.",
        role: "Solo",
        tags: ["Unity", " C#", " Personal"],
    },
    {
        title: "Quick Hack Gameplay Mechanic - Gameplay Programming",
        category: "Projects",
        thumbnail: "images/QuickHackOg/QuickhackOriginalThumb.png",
        gifs: ["images/QuickHackOg/QuickHackOg-Zoom.gif",
            "images/QuickHackOg/QuickHackOg-OverheatDistract.gif",
            "images/QuickHackOg/QuickHackOg-ShortCircuit.gif",
            "images/QuickHackOg/QuickHackOg-Suicide.gif"
        ],
        captions: ["Opening the hack mode/Zooming function",
            "The Overheat and Distract hacks",
            "The Short Circuit hack",
            "The Suicide Hack"
        ],
        link: "https://lisran25.itch.io/cyberpunk-quickhack-system-unity-conversion",
        blurb: "An Unreal Engine project recreating the Quick Hack mechanic from Cyberpunk 2077 for a uni Gameplay Programming module.",
        contribution: "I recreated a base version of the Quick Hack system from Cyberpunk 2077, the idea is this base version should be built in such a way that it could be expanded for a full game release in a professional environment.",
        role: "Solo",
        tags: ["Unreal", " C++/Blueprints", " University"],
    },
    {
        title: "Marathon (2026) Destroyer Movement + Heat System Recreation",
        category: "Projects",
        thumbnail: "images/Mara/MaraThumb.png",
        gifs: ["images/Mara/Mara-MovementOptions.gif",
            "images/Mara/Mara-Cooldown.gif"
        ],
        captions: ["Player using movement options (Sprint, Tac-Sprint and Dash)",
            "Heat Cooldown"
        ],
        link: "https://lisran25.itch.io/marathon-destroyer-movement-recreation",
        blurb: "A small personal project recreating the movement system of the Destroyer shell from Marathon(2026) as well as recreating the games heat system with simple UI.",
        contribution: "I created the movement options available to the Destroyer shell and the games heat/stamina system",
        role: "Solo",
        tags: ["Unity", " C#", " Personal"],
    },
    {
        title: "Poolatro - Game Programming and System Architectures",
        category: "Projects",
        thumbnail: "images/Pool/PoolThumb.png",
        gifs: ["images/Pool/Pool-Demo.gif"],
        captions: ["Gameplay"
        ],
        link: " ",
        blurb: "A group project for university built on the PlayStation 5 Development Kits.",
        contribution: "I created the aiming UI, Controller Feedback and the sound effects + music. Helped create player input, points system, round changing, options menu.",
        role: "Group",
        tags: ["Abertay's Skateboard Engine", " C++", " University"],
    },
    {
        title: "Genetic Algorithms in game AI",
        category: "Projects",
        thumbnail: "images/Ai/AiThumb.png",
        gifs: ["images/Ai/Ai-Demo.gif"],
        captions: ["Ai simulation in progress"
        ],
        link: "https://lisran25.itch.io/genetic-algorithms-in-stealth-game-ai",
        blurb: "A university Ai module where I chose to use genetic algorithms to make 2 improving Ai characters in a stealth game.",
        contribution: "I created the logic for both Ai characters as well as the logic that handles their improvements across generations",
        role: "Solo",
        tags: ["Unity", " C#", " University"],
    },
    {
        title: "The Lonely Ghost: Super Mega Awesome Edition - Games Programming",
        category: "Projects",
        thumbnail: "images/TLG/TLGThumb.png",
        gifs: ["images/TLG/TLG-UpgradeDemo1.gif",
            "images/TLG/TLG-UpgradeDemo2.gif",
            "images/TLG/TLG-UpgradeReplace.gif"
        ],
        captions: ["Initial Upgrade Selection",
            "Upgrade in Use",
            "Upgrade Replacing"
        ],
        link: " ",
        blurb: "The personal extension portion of a 1st year games programming module, built off an intial group project done in SFML.",
        contribution: "Expanded on the HUD, fixed some technical issues and most importantly expanded the updgrade system.",
        role: "Solo/Team",
        tags: ["SFML", " C++", " University"],
    },
    {
        title: "Space Game: Name Not Included",
        category: "Projects",
        thumbnail: "images/SpaceGame/SpaceGameThumb.png",
        gifs: ["images/SpaceGame/SpaceGame-Demo.gif"],
        captions: ["Gameplay"],
        link: "https://s-lock.itch.io/space",
        blurb: "A small game made for the 2024 AGDS Freshers Jam.",
        contribution: "I created dark energy pickup system in the game.",
        role: "Team",
        tags: ["Unity", " C#", " Game Jam"],
    },
    {
        title: "Graphics programming with shaders",
        category: "Projects",
        thumbnail: "images/GraphShaders/GraphShadersThumb.png",
        gifs: ["images/GraphShaders/GraphShaders-VertexManipulation.gif",
            "images/GraphShaders/GraphShaders-LightAdjustment1.gif",
            "images/GraphShaders/GraphShaders-LightAdjustment2.gif",
            "images/GraphShaders/GraphShaders-Bloom.gif"
        ],
        captions: ["Vertex Manipulation",
            "Light Adjustment",
            "More Light Adjustment",
            "Post Processing: Bloom Adjustment"
        ],
        link: " ",
        blurb: "A university project focused on graphics programming with shaders.",
        contribution: "I created all features present.",
        role: "Solo",
        tags: ["Abertay's Skateboard Engine", " C++", " University"],
    },
    {
        title: "Graphics programming",
        category: "Projects",
        thumbnail: "images/Graph/GraphThumb.png",
        gifs: ["images/Graph/Graph-Demo.gif"],
        captions: ["Light Adjustment"],
        link: " ",
        blurb: "A university project focused on graphics programming.",
        contribution: "I created all features present.",
        role: "Solo",
        tags: ["Abertay's Skateboard Engine", " C++", " University"],
    },
];

const Projects = PROJECTS.filter(p => p.category === "Projects");
//const otherProjects = PROJECTS.filter(p => p.category === "non-uni");

function renderGrid(list, containerId) 
{
  const grid = document.getElementById(containerId);

  list.forEach((p, i) => 
  {
    const card = document.createElement("div");
    card.className = "card-btn";
    card.innerHTML = `
      <img class="card-thumb" src="${p.thumbnail}" alt="" onerror="this.style.display='none'">
      <h3>${p.title}</h3>
      <p class="card-blurb">${p.blurb}</p>
      <p class="card-tags">${p.tags}</p>
    `;
    card.addEventListener("click", () => openProject(list, i));
    card.addEventListener("mouseenter", () => { new Image().src = encodeURI(p.gifs[0]); }, { once: true });
    grid.appendChild(card);
  });
}

const backdrop = document.getElementById("project-backdrop");

document.getElementById("project-close").addEventListener("click", () => 
{
    backdrop.classList.remove("open");
    document.getElementById("project-media").removeAttribute("src");
});


let currentProject = null;
let currentIndex = 0;

function showMedia(i) 
{
    const media = document.getElementById("project-media");
    const wrap = media.parentElement;
    const captionEl = document.getElementById("media-caption");
    currentIndex = i;

    const src = encodeURI(currentProject.gifs[i]);

    wrap.classList.add("loading");
    media.removeAttribute("src");//drop stale gif

    media.onload = () => {
        if (media.getAttribute("src") === src) wrap.classList.remove("loading");
    };
    media.onerror = () => {
        wrap.classList.remove("loading");
        console.warn("Failed to load:", src);
    };

    media.src = src;

    const caption = (currentProject.captions || [])[i] || "";
    captionEl.textContent = caption;
    captionEl.style.display = caption ? "block" : "none";
}

function openProject(list, i) {
    currentProject = list[i];
    document.getElementById("project-title").textContent = currentProject.title;
    document.getElementById("project-role").textContent = currentProject.role;
    document.getElementById("project-blurb").textContent = currentProject.blurb;
    document.getElementById("project-contribution").textContent = currentProject.contribution;

    const linkEl = document.getElementById("project-link");
    if (currentProject.link) {
        linkEl.innerHTML = "Link: ";
        const a = document.createElement("a");
        a.href = currentProject.link;
        a.textContent = currentProject.link;
        a.target = "_blank";
        a.rel = "noopener";
        linkEl.appendChild(a);
        linkEl.style.display = "block";
    }
    else {
        linkEl.style.display = "none";
    }

    // hide arrows if there's only one gif
    const multi = currentProject.gifs.length > 1;
    document.getElementById("media-prev").style.display = multi ? "" : "none";
    document.getElementById("media-next").style.display = multi ? "" : "none";

    showMedia(0);
    backdrop.classList.add("open");
}

document.getElementById("media-prev").addEventListener("click", () => 
{
  const newIndex = (currentIndex - 1 + currentProject.gifs.length) % currentProject.gifs.length;
  showMedia(newIndex);
});

document.getElementById("media-next").addEventListener("click", () => 
{
  const newIndex = (currentIndex + 1) % currentProject.gifs.length;
  showMedia(newIndex);
});


renderGrid(Projects, "projects-grid-personal");
/*renderGrid(uniProjects, "projects-grid-uni");*/