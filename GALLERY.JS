
const uploadButton = document.getElementById("upload-button");
const photoInput = document.getElementById("photo-upload");

uploadButton.addEventListener("click", async () => {
    const file = photoInput.files[0];

    if (!file) {
        alert("Please select a photo first.");
        return;
    }

    const { data: { user }, error: authError } =
        await supabase.auth.getUser();

    if (authError || !user) {
        alert("Please sign in first.");
        window.location.href = "index.html";
        return;
    }

    const fileName = `${user.id}/${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
        .from("photos")
        .upload(fileName, file);

    if (error) {
        alert("Upload failed: " + error.message);
    } else {
        alert("Photo uploaded successfully!");
    }
});

async function loadPhotos() {
    const { data: imageData, error: urlError } =
    await supabase.storage
        .from("photos")
        .createSignedUrl(photo.name, 3600);

if (urlError) {
    console.error(urlError.message);
    return;
}

    const gallery = document.getElementById("photo-gallery");
    gallery.innerHTML = "";

    data.forEach(photo => {
        if (!photo.name) return;

       image.src = imageData.signedUrl;

        const image = document.createElement("img");
        image.src = imageData.publicUrl;
        image.alt = "Uploaded photo";
        image.style.width = "250px";
        image.style.margin = "10px";

        gallery.appendChild(image);
    });
}


async function loadPhotos() {
    const { data: { user }, error: authError } =
        await supabase.auth.getUser();

    if (authError || !user) {
        window.location.href = "index.html";
        return;
    }

    const { data, error } = await supabase.storage
        .from("photos")
        .list(user.id, {
            limit: 100,
            sortBy: { column: "created_at", order: "desc" }
        });

    if (error) {
        console.error(error.message);
        return;
    }

    const gallery = document.getElementById("photo-gallery");
    gallery.innerHTML = "";

    for (const photo of data) {
        if (!photo.name) continue;

        const filePath = `${user.id}/${photo.name}`;

        const { data: imageData, error: urlError } =
            await supabase.storage
                .from("photos")
                .createSignedUrl(filePath, 3600);

        if (urlError) {
            console.error(urlError.message);
            continue;
        }

        const image = document.createElement("img");
        image.src = imageData.signedUrl;
        image.alt = "Uploaded photo";
        image.style.width = "250px";
        image.style.margin = "10px";

        gallery.appendChild(image);
    }
}

loadPhotos();
