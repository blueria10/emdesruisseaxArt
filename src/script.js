// ProjectData holds the bio for each website in the portfolio
const projectData = {
    portfolio: {
        img: "https://64.media.tumblr.com/52a6386b6659ed1e7f147eb0dd06a8be/2f49d74ee1fdfb13-18/s1280x1920/21b96a567c1976796fb215a74b5745beb840c503.pnj",
        year: "January 2026",
        medium: "Creative Tech Portfolio",
        quote: "A digital space exploring the intersection of art and technology, in a Y2K-inspired design.",
        themes: [" Creative Tech ", " Y2K Design ", " Art & Technology "],
        bio: `Creative Portfolio: My work at the intersection of art and technology.<br><br>
                I build at the intersection of art and technology. My work explores how software can be used as a medium to create immersive, interactive, and multisensory experiences.<br><br>
                By combining my background in Computer Science and Cognitive Science, I design digital spaces that go beyond static visuals. My projects range from generative art installations and interactive zines to complex web-based simulations, each built to challenge how we perceive information and interact with digital media.<br><br>
                <strong>My Approach:</strong><br>
                <ul>
                <li><strong>Human-Centered Design:</strong> I focus on the user’s experience, ensuring that every interaction is intuitive, purposeful, and engaging.</li>
                <li><strong>Generative & Interactive:</strong> I use code to build systems that react, evolve, and come to life, turning passive viewers into active participants.</li>
                <li><strong>Technological Artistry:</strong> I bridge the gap between engineering and creative expression, finding new ways to tell stories using modern web technologies.</li>
                </ul>`,
        link: "https://blueria10.github.io/CreativePortfolio/"
    },
    lyric: {
        img: "https://cdn.myportfolio.com/ad582adc-8638-4016-8884-8af291b20599/35fb43c1-2c81-4dff-8358-431ea9043a4e_rw_1920.png?h=0c1e33c35966a9d8ef87571785169043",
        year: "February 2026",
        medium: "Interactive Web App",
        quote: "A creative tool that turns songs and lyrics into visual art.",
        themes: ["  Music ", "   Generative Art   ", " Typography "],
        bio: `The Lyric Catalyst is an exploration into auditory visuals and linguistic patterns.<br><br>
              <strong>What it is:</strong> An interactive art project that turns song lyrics into digital visuals.<br><br>
              <strong>The Problem:</strong> Most music videos or lyric sites are just static text or pre-made videos. I wanted to see if I could make music feel like a living, moving art piece by using code.<br><br>
              <strong>What I did:</strong><br>
              <ul>
                <li><strong>Analyzed the Lyrics:</strong> I built a system that looks at the rhythm and words of a song to decide how the visuals should behave.</li>
                <li><strong>Coded the visuals:</strong> I used programming (JavaScript) to create art that changes in real-time. Depending on the song, the visuals might look like floating words, geometric shapes, or clashing colors.</li>
                <li><strong>Made it Interactive:</strong> I designed the site so the user isn't just watching—they are experiencing the music through the motion on the screen.</li>
              </ul>
              <strong>Why it matters:</strong> It combines Computer Science (coding the logic) and Art (designing the visual experience). It shows how code can change the way we "listen" to music by adding a visual layer that reacts to the beat.`,
        link: "https://blueria10.github.io/Emmanuella-s-The-Lyric-Catalyst/"
    },
    exhaust: {
        img:"https://64.media.tumblr.com/1598fa189c772a97cb21fca57d493190/99f9efb17a276846-9b/s1280x1920/68f6b59e4e047426f7b62d15a3350731e7af5b42.pnj",
        year: "April 2026",
        medium: "Interactive Digital Experience",
        quote: "An exploration of how digital systems extract, archive, and manipulate our personal identities.",
        themes: [" Surveillance ", "    Dark Patterns   ", " Interactive Storytelling "],
        bio: `Digital Exhaust: an interactive game on how digital systems extract and archive your identity.<br><br>
              Digital Exhaust is a browser-based game/experiment that shows how websites "read" and track you. It uses a game-like interface to lead you through a series of tasks, while in the background, it captures your choices, reaction times, and typing habits to build a profile of your digital identity.<br><br>
              This project was built to explore the tension between user interaction and data extraction. By gamifying the process, it reveals the labor we do for algorithms every day.<br><br>
              <strong>The Goal</strong><br>
              <ul>
                <li><strong>Systemic Critique:</strong> Demonstrate how "dark patterns" (subtle design choices that nudge users toward compliance) are used to harvest personal metadata.</li>
                <li><strong>Behavioral Research:</strong> To use Cognitive Science to understand how people react when a computer is "watching" them.</li>
              </ul>`,
        link: "https://blueria10.github.io/digital-exhaust/"
    },
    zine: {
        img: "https://64.media.tumblr.com/e09ddb253b94f727b66e399b2d973269/a27017fa96c14b4e-a0/s1280x1920/847a2c5ca0edad034c83a09ffb60c64f38ed7633.pnj",
        year: "March 2026",
        medium: "Print Media & Typography",
        quote: "Deconstructing language through the tactile medium of self-published print.",
        themes: [" Typography  ", "  Deconstruction  ", "  Print Media "],
        bio: `A visual exploration of society, the government, and print design.<br><br>
              <strong>The Approach</strong><br>
              <ul>
                <li><strong>Material:</strong> Focusing on the physical texture of the paper and plastic pages.</li>
                <li><strong>Call:</strong> A collection revealing a call to protest.</li>
              </ul>`,
        link: "https://blueria10.github.io/Look-Again-Zine/"
    },
    trees: {
        img: "https://64.media.tumblr.com/6147f40145bc317310514bf17bf98b4b/5632e583b84a9129-83/s1280x1920/0e6026e0f8b84f5aa2600e739601a159c5896efd.pnj",
        year: "February 2026",
        medium: "Interactive Digital Experience",
        quote: "The world in front of me before, during, and after 30 minutes.",
        themes: [" Illustration  ", "  Navigation  ", "  Observation "],
        bio: `Looking beyond the surface, and getting a closer look at the things we tend to pass by.<br><br>
              <strong>The Approach</strong><br>
              <ul>
                <li><strong>Process:</strong> Observe, document, sketch, design web app.</li>
              </ul>`,
        link: "https://blueria10.github.io/LookatTrees/"
    }
};

function showProject(id) {
    const data = projectData[id];
    const display = document.getElementById('display-area');
    
    // Generate the theme pills if they exist
    let themesHTML = '';
    if (data.themes) {
        themesHTML = data.themes.map(theme => `<span class="theme-pill">${theme}</span>`).join('');
    }

    display.innerHTML = `
        <a href="${data.link}" target="_blank">
            <img src="${data.img}" alt="${id}">
        </a>

        
        <div class="content-bio">
            <div class="gallery-label">
                <span class="label-year">${data.year || '2024'}</span>
                <span class="label-divider">—</span>
                <span class="label-medium">${data.medium || 'Digital Media'}</span>
            </div>

            ${data.quote ? `<blockquote class="artist-quote">"${data.quote}"</blockquote>` : ''}

            <div class="bio-text">
                ${data.bio}
            </div>
            
            ${themesHTML ? `<div class="themes-container"><span class="themes-title">Explorations:</span> ${themesHTML}</div>` : ''}
            <br>

            <a href="${data.link}" target="_blank" class="view-artwork-btn button-art">View the Work</a>
            
        </div>
    `;
}