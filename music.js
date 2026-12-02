
document.addEventListener("DOMContentLoaded", function () {

    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicToggle");
    const volume = document.getElementById("volumeSlider");

    if (!music || !button || !volume) {
        alert("The music player could not be found on this page.");
        return;
    }

    // Restore saved volume
    const savedVolume = localStorage.getItem("shopMusicVolume");
    volume.value = savedVolume !== null ? savedVolume : 50;
    music.volume = Number(volume.value) / 100;

    // Restore saved playback position
    const savedTime = localStorage.getItem("shopMusicTime");

    music.addEventListener("loadedmetadata", function () {
        if (savedTime !== null) {
            const position = Number(savedTime);

            if (Number.isFinite(position) &&
                position >= 0 &&
                position < music.duration) {
                music.currentTime = position;
            }
        }
    });

    function updateButton() {
        if (music.paused) {
            button.textContent = "▶";
            button.setAttribute("aria-label", "Play music");
        } else {
            button.textContent = "Ⅱ";
            button.setAttribute("aria-label", "Pause music");
        }
    }

    // Play and pause
    button.addEventListener("click", function () {
        if (music.paused) {
            music.play()
                .then(function () {
                    localStorage.setItem("shopMusicPlaying", "true");
                    updateButton();
                })
                .catch(function (error) {
                    alert("Music could not play. Please check that audio/audio.mp3 exists and is a working audio file.");
                    console.error("Music playback error:", error);
                });
        } else {
            music.pause();
            localStorage.setItem("shopMusicPlaying", "false");
            localStorage.setItem("shopMusicTime", music.currentTime);
            updateButton();
        }
    });

    // Volume control
    volume.addEventListener("input", function () {
        music.volume = Number(volume.value) / 100;
        localStorage.setItem("shopMusicVolume", volume.value);
    });

    // Save playback position
    music.addEventListener("timeupdate", function () {
        localStorage.setItem("shopMusicTime", music.currentTime);
    });

    window.addEventListener("pagehide", function () {
        localStorage.setItem("shopMusicTime", music.currentTime);
    });

    updateButton();

});
