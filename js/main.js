// Expand case study images when clicked

document.querySelectorAll(".case-image img").forEach(image => {
    image.tabIndex = 0;
    image.setAttribute("role", "button");

    function openImage() {
        const lightbox = document.createElement("div");
        lightbox.className = "image-lightbox";

        const expandedImage = document.createElement("img");
        expandedImage.src = image.src;
        expandedImage.alt = image.alt;

        const closeButton = document.createElement("button");
        closeButton.className = "image-lightbox-close";
        closeButton.textContent = "×";
        closeButton.setAttribute("aria-label", "Close image");

        lightbox.append(expandedImage, closeButton);
        document.body.appendChild(lightbox);

        document.body.style.overflow = "hidden";
        closeButton.focus();

        function closeImage() {
            lightbox.remove();
            document.body.style.overflow = "";
            document.removeEventListener("keydown", handleEscape);
            image.focus();
        }

        function handleEscape(event) {
            if (event.key === "Escape") {
                closeImage();
            }
        }

        lightbox.addEventListener("click", closeImage);
        document.addEventListener("keydown", handleEscape);
    }

    image.addEventListener("click", openImage);

    image.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openImage();
        }
    });
});