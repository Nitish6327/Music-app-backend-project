const { ImageKit } = require("@imagekit/nodejs");

console.log("========== IMAGEKIT CONFIG ==========");

console.log(
    "PRIVATE KEY:",
    process.env.IMAGEKIT_PRIVATE_KEY ? "LOADED" : "MISSING"
);

console.log(
    "PUBLIC KEY:",
    process.env.IMAGEKIT_PUBLIC_KEY ? "LOADED" : "MISSING"
);

console.log(
    "URL ENDPOINT:",
    process.env.IMAGEKIT_URL_ENDPOINT || "MISSING"
);

console.log("=====================================");

const ImageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadFile(file) {

    try {

        console.log("========== IMAGEKIT UPLOAD ==========");

        if (!file) {
            throw new Error("No file received");
        }

        if (!Buffer.isBuffer(file)) {
            throw new Error("File is not a Buffer");
        }

        console.log("Buffer received:", true);
        console.log("File size:", file.length);

        const fileName = `music_${Date.now()}.mp3`;

        console.log("File name:", fileName);
        console.log("Folder:", "yt-complete-backend/music");
        console.log("Sending request to ImageKit...");

        const result = await ImageKitClient.files.upload({
            file: file,
            fileName: fileName,
            folder: "yt-complete-backend/music"
        });

        console.log("=====================================");
        console.log("IMAGEKIT UPLOAD SUCCESS");
        console.log("File ID:", result.fileId);
        console.log("URL:", result.url);
        console.log("=====================================");

        return result;

    } catch (error) {

        console.error("=====================================");
        console.error("IMAGEKIT UPLOAD FAILED");
        console.error("Error:", error);
        console.error("=====================================");

        throw error;
    }
}

module.exports = {
    uploadFile
};