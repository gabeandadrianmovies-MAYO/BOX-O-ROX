const toggle=document.querySelector('#menuToggle'),sidebar=document.querySelector('#sidebar'),backdrop=document.querySelector('#menuBackdrop');
function menu(open){sidebar.classList.toggle('open',open);sidebar.inert=!open;backdrop.hidden=!open;document.body.classList.toggle('menu-open',open);toggle.textContent=open?'✕':'☰';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');if(open)sidebar.querySelector('a').focus();else toggle.focus();}
toggle.addEventListener('click',()=>menu(!sidebar.classList.contains('open')));backdrop.addEventListener('click',()=>menu(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sidebar.classList.contains('open'))menu(false)});
const albumButton=document.querySelector('#albumButton'),details=document.querySelector('#albumDetails');if(albumButton&&details){albumButton.setAttribute('aria-controls','albumDetails');albumButton.setAttribute('aria-expanded','false');albumButton.addEventListener('click',()=>{details.hidden=!details.hidden;albumButton.textContent=details.hidden?'Album Information':'Hide Information';albumButton.setAttribute('aria-expanded',String(!details.hidden))})}
const back=document.querySelector('#backToTop');function update(){back.classList.toggle('visible',scrollY>500)}window.addEventListener('scroll',update,{passive:true});back.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));update();document.querySelector('#year').textContent=new Date().getFullYear();
// BUILD 001C — THE JUKEBOX

if (document.getElementById("jukebox")) {

    const audio = document.getElementById("audioPlayer");
    const play = document.getElementById("playTrack");
    const seek = document.getElementById("seekBar");
    const volume = document.getElementById("volumeBar");
    const record = document.getElementById("record");
    const playlist = document.getElementById("playlist");
    const upload = document.getElementById("audioUpload");
    const status = document.getElementById("playerStatus");

    // Official songs will go here in the future.

    const tracks = [];

    let currentTrack = -1;

    audio.volume = 0.5;

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return "0:00";

        const minutes = Math.floor(seconds / 60);
        const remaining = Math.floor(seconds % 60);

        return minutes + ":" +
            String(remaining).padStart(2, "0");
    }

    function renderPlaylist() {
        playlist.replaceChildren();

        if (tracks.length === 0) {
            playlist.textContent = "The playlist is empty.";
            return;
        }

        tracks.forEach((track, index) => {

            const button = document.createElement("button");

            button.className = "playlist-track";
            button.textContent =
                (index + 1) + ". " + track.title;

            if (index === currentTrack) {
                button.classList.add("selected");
            }

            button.addEventListener("click", () => {
                loadTrack(index, true);
            });

            playlist.appendChild(button);
        });
    }

    function startPlaying() {
        audio.play().catch(() => {
            status.textContent =
                "Unable to play this audio file.";
        });
    }

    function loadTrack(index, autoplay = false) {

        if (!tracks.length) return;

        currentTrack =
            (index + tracks.length) % tracks.length;

        const track = tracks[currentTrack];

        audio.src = track.src;

        document.getElementById("trackName").textContent =
            track.title;

        document.getElementById("trackArtist").textContent =
            track.artist;

        seek.value = 0;

        document.getElementById("currentTime").textContent =
            "0:00";

        document.getElementById("duration").textContent =
            "0:00";

        status.textContent = "Track selected.";

        renderPlaylist();

        if (autoplay) startPlaying();
    }

    play.addEventListener("click", () => {

        if (!tracks.length) {
            status.textContent =
                "Load an audio file to get started!";
            return;
        }

        if (currentTrack === -1) {
            loadTrack(0, true);
        } else if (audio.paused) {
            startPlaying();
        } else {
            audio.pause();
        }
    });

    document.getElementById("nextTrack")
        .addEventListener("click", () => {
            loadTrack(currentTrack + 1, true);
        });

    document.getElementById("previousTrack")
        .addEventListener("click", () => {
            loadTrack(currentTrack - 1, true);
        });

    audio.addEventListener("play", () => {
        play.textContent = "⏸";
        play.setAttribute("aria-label", "Pause");
        record.classList.add("playing");
        status.textContent = "Now playing.";
    });

    audio.addEventListener("pause", () => {
        play.textContent = "▶";
        play.setAttribute("aria-label", "Play");
        record.classList.remove("playing");
        status.textContent = "Paused.";
    });

    audio.addEventListener("ended", () => {
        loadTrack(currentTrack + 1, true);
    });

    audio.addEventListener("error", () => {
        status.textContent = "Audio file could not be loaded.";
        record.classList.remove("playing");
    });

    audio.addEventListener("loadedmetadata", () => {

        document.getElementById("duration").textContent =
            formatTime(audio.duration);
    });

    audio.addEventListener("timeupdate", () => {

        if (Number.isFinite(audio.duration) &&
            audio.duration > 0) {

            seek.value =
                audio.currentTime / audio.duration * 100;
        }

        document.getElementById("currentTime").textContent =
            formatTime(audio.currentTime);
    });

    seek.addEventListener("input", () => {

        if (Number.isFinite(audio.duration)) {
            audio.currentTime =
                seek.value / 100 * audio.duration;
        }
    });

    volume.addEventListener("input", () => {
        audio.volume = Number(volume.value);
    });

    upload.addEventListener("change", () => {

        Array.from(upload.files).forEach(file => {

            tracks.push({
                title: file.name.replace(/\.[^.]+$/, ""),
                artist: "Local audio",
                src: URL.createObjectURL(file)
            });
        });

        renderPlaylist();

        if (currentTrack === -1 && tracks.length) {
            loadTrack(0);
        }

        upload.value = "";
    });

    renderPlaylist();

    if (tracks.length) loadTrack(0);

    console.log("BOX O ROX JUKEBOX ONLINE!");
}

// BUILD 001D — ALBUM NAVIGATION

{
    const albumNav = document.getElementById("navigation");

    if (albumNav &&
        !albumNav.querySelector('a[href="pebbles.html"]')) {

        const albumLink = document.createElement("a");

        albumLink.href = "pebbles.html";
        albumLink.textContent = "PEBBLES!";

        const musicLink =
            albumNav.querySelector('a[href="music.html"]');

        if (musicLink) {
            musicLink.after(albumLink);
        } else {
            albumNav.appendChild(albumLink);
        }
    }

    console.log("PEBBLES! ALBUM EXPERIENCE ONLINE!");
}

// BUILD 001E — GALLERY NAVIGATION

{
    const nav = document.getElementById("navigation");

    if (nav &&
        !nav.querySelector('a[href="gallery.html"]')) {

        const link = document.createElement("a");

        link.href = "gallery.html";
        link.textContent = "Behind the Box";

        const album =
            nav.querySelector('a[href="pebbles.html"]');

        if (album) {
            album.after(link);
        } else {
            nav.appendChild(link);
        }
    }
}

// BUILD 001E — MEDIA GALLERY

if (document.getElementById("galleryGrid")) {

    const grid = document.getElementById("galleryGrid");
    const empty = document.getElementById("galleryEmpty");
    const upload = document.getElementById("mediaUpload");
    const category = document.getElementById("mediaCategory");
    const viewer = document.getElementById("mediaViewer");
    const content = document.getElementById("viewerContent");
    const title = document.getElementById("viewerTitle");

    // Permanent official media will go here.

    const mediaItems = [];

    let activeFilter = "all";

    function renderGallery() {

        grid.replaceChildren();

        const filtered = mediaItems.filter(item =>
            activeFilter === "all" ||
            item.type === activeFilter ||
            item.category === activeFilter
        );

        empty.hidden = filtered.length > 0;

        empty.textContent = mediaItems.length
            ? "No media in this category."
            : "Nothing in the box yet!";

        filtered.forEach(item => {

            const card = document.createElement("button");
            card.className = "gallery-item";

            const preview = document.createElement(
                item.type === "image" ? "img" : "video"
            );

            preview.src = item.src;

            if (item.type === "image") {
                preview.alt = item.title;
                preview.loading = "lazy";
            } else {
                preview.muted = true;
                preview.preload = "metadata";
                preview.playsInline = true;
            }

            const description =
                document.createElement("div");

            description.className = "gallery-description";

            const name = document.createElement("strong");
            name.textContent = item.title;

            const label = document.createElement("small");

            label.textContent =
                item.category + " • " +
                (item.type === "image" ? "Photo" : "Video");

            description.append(name, label);
            card.append(preview, description);

            card.addEventListener("click", () => {
                openMedia(item);
            });

            grid.appendChild(card);
        });
    }

    function openMedia(item) {

        content.replaceChildren();

        const media = document.createElement(
            item.type === "image" ? "img" : "video"
        );

        media.src = item.src;

        if (item.type === "image") {
            media.alt = item.title;
        } else {
            media.controls = true;
            media.playsInline = true;
        }

        content.appendChild(media);
        title.textContent = item.title;

        viewer.showModal();
    }

    document.getElementById("closeViewer")
        .addEventListener("click", () => {
            viewer.close();
        });

    viewer.addEventListener("close", () => {
        content.replaceChildren();
    });

    document.querySelectorAll(".gallery-filters .filter")
        .forEach(button => {

            button.addEventListener("click", () => {

                activeFilter = button.dataset.filter;

                document.querySelectorAll(
                    ".gallery-filters .filter"
                ).forEach(other => {
                    other.classList.toggle(
                        "active", other === button
                    );
                });

                renderGallery();
            });
        });

    upload.addEventListener("change", () => {

        Array.from(upload.files).forEach(file => {

            let type;

            if (file.type.startsWith("image/")) {
                type = "image";
            } else if (file.type.startsWith("video/")) {
                type = "video";
            } else {
                return;
            }

            mediaItems.push({
                title: file.name.replace(/\.[^.]+$/, ""),
                type: type,
                category: category.value,
                src: URL.createObjectURL(file)
            });
        });

        activeFilter = "all";

        document.querySelectorAll(
            ".gallery-filters .filter"
        ).forEach(button => {
            button.classList.toggle(
                "active", button.dataset.filter === "all"
            );
        });

        upload.value = "";

        renderGallery();
    });

    renderGallery();

    console.log("BEHIND THE BOX IS ONLINE!");
}

// BUILD 001F — OFFICIAL BRANDING

{
    let favicon =
        document.querySelector('link[rel="icon"]');

    if (!favicon) {
        favicon = document.createElement("link");
        favicon.rel = "icon";
        document.head.appendChild(favicon);
    }

    favicon.href = "logo.webp";
    favicon.type = "image/webp";

    if (!document.querySelector('meta[name="theme-color"]')) {
        const theme = document.createElement("meta");

        theme.name = "theme-color";
        theme.content = "#101010";

        document.head.appendChild(theme);
    }

    console.log("BOX O ROX — OFFICIALLY BRANDED!");
}
// BUILD 001G.2 — LEGAL FOOTER

{
    const footer = document.querySelector("footer");

    if (footer &&
        !footer.querySelector('a[href="legal.html"]')) {

        const link = document.createElement("a");

        link.href = "legal.html";
        link.className = "legal-link";
        link.textContent = "Privacy & Copyright";

        footer.appendChild(link);
    }

    console.log("BOX O ROX — LEGAL PAGE ONLINE!");
}
