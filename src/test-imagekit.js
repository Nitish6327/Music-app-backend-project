require("dotenv").config();

const fs = require("fs");
const { ImageKit } = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function testUpload() {
    try {
        console.log("Starting ImageKit test...");

        const file = fs.readFileSync("./test.mp3");

        console.log("File loaded");
        console.log("Size:", file.length);

        const result = await imagekit.files.upload({
            file: file,
            fileName: `test_${Date.now()}.mp3`,
            folder: "yt-complete-backend/music"
        });

        console.log("UPLOAD SUCCESS!");
        console.log(result);

    } catch (error) {
        console.error("UPLOAD FAILED!");
        console.error(error);
    }
}

testUpload();