(() => {
    const videos = document.querySelectorAll("video[data-src]");

    const startVideo = (video) => {
        if (!video.hasAttribute("src")) {
            video.src = video.dataset.src;
            video.load();
        }

        video.play().catch((error) => {
            console.error("Unable to play video preview:", error);
        });
    };

    if ("IntersectionObserver" in window) {
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(({ target: video, isIntersecting }) => {
                if (isIntersecting) {
                    startVideo(video);
                } else {
                    video.pause();
                }
            });
        }, { threshold: 0.5 });

        videos.forEach((video) => videoObserver.observe(video));
    } else {
        videos.forEach(startVideo);
    }
})();
