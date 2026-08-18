const musicModel = require("../models/music.model");
const { uploadFile } = require("../services/storage.services");
const jwt = require("jsonwebtoken");
const album = require("../models/album.model");


async function createMusic(req, res) {
    try {
        console.log("1. Music request received");

        const user = req.user;

        console.log("User:", user);

        if (user.role !== "artist") {
            return res.status(403).json({
                message: "Only artists can upload music"
            });
        }

        const { title } = req.body;
        const file = req.file;

        if (!title) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        if (!file) {
            return res.status(400).json({
                message: "Music file is required"
            });
        }

        console.log("Starting ImageKit upload...");

        const result = await uploadFile(file.buffer);

        const music = await musicModel.create({
            uri: result.url,
            title: title,
            artist: user.id
        });

        return res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        });

    } catch (error) {
        console.error("Create music error:", error);

        return res.status(500).json({
            message: "Failed to upload music",
            error: error.message
        });
    }
}


async function createAlbum(req, res) {
    try {
        // authArtist middleware already verified the JWT and the "artist" role,
        // and attached the decoded payload to req.user — no need to re-verify here.
        const { title, musics } = req.body;

        const newAlbum = await album.create({
            title: title,
            musics: musics,
            artist: req.user.id
        });

        console.log("Album created:", newAlbum);

        return res.status(201).json({
            message: "Album created successfully",
            album: newAlbum
        });

    } catch (error) {
        console.error("Create album error:", error);
        return res.status(500).json({
            message: "Failed to create album",
            error: error.message
        });
    }
}

async function getAllMusics(req, res) {
    try {
        const musics = await musicModel.find();
        return res.status(200).json({
            message: "All musics fetched successfully",
            musics: musics
        });
    } catch (error) {
        console.error("Get all musics error:", error);
        return res.status(500).json({ message: "Failed to fetch musics", error: error.message });
    }
}

async function getAllAlbums(req, res) {
    try {
        // was using an undefined `albumModel` — the model imported at the top is `album`
        const albums = await album.find().populate("artist", "userName email").populate("musics");
        return res.status(200).json({
            message: "All albums fetched successfully",
            albums: albums
        });
    } catch (error) {
        console.error("Get all albums error:", error);
        return res.status(500).json({ message: "Failed to fetch albums", error: error.message });
    }
}

async function getAllAlbumsById(req, res) {
    try {
        const albumId = req.params.albumId;
        const foundAlbum = await album.findById(albumId).populate("artist", "userName email").populate("musics");
        return res.status(200).json({
            message: "Album fetched successfully",
            album: foundAlbum
        });
    } catch (error) {
        console.error("Get album by id error:", error);
        return res.status(500).json({ message: "Failed to fetch album", error: error.message });
    }
}


module.exports = {
    createMusic,
    createAlbum,
    getAllMusics,
    getAllAlbums,
    getAllAlbumsById
};