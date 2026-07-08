const express = require("express");
const router = express.Router();

const fetch = require("node-fetch");
const multer = require("multer");
const fs = require("fs");

const upload = multer({
    dest: "uploads/"
});

router.post("/", upload.single("image"), async (req, res) => {

    try {

        const userMessage = req.body.message;

        let body = {
            model: "llava:latest",
            prompt: userMessage,
            stream: false
        };

        // If image uploaded
        if (req.file) {

            const imageBase64 = fs.readFileSync(req.file.path, {
                encoding: "base64"
            });

            body.images = [imageBase64];

            // delete uploaded file
            fs.unlinkSync(req.file.path);
        }

        const ollamaResponse = await fetch(
            "http://localhost:11434/api/generate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(body)
            }
        );

        const data = await ollamaResponse.json();

        if (data.response) {
            res.json({
                reply: data.response
            });
        } else {
            res.status(500).json({
                error: "No response from Ollama"
            });
        }

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: "Ollama Error"
        });

    }

});

module.exports = router;

