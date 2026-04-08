import "dotenv/config";
import express from "express";
import multer from "multer";
import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const app = express();
const upload = multer();
const ai = new GoogleGenAI({
	apiKey: process.env.GEMINI_API_KEY,
});

const MODEL = "gemini-2.5-flash"
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
	res.send('Hello Dwik!');
})

app.post('/generate-text', async (req, res) => {
	const {prompt} = req.body;

	try {
		const response = await ai.models.generateContent({
			model: MODEL,
			contents: prompt,
		});

		res.status(200).json({result: response.text});
	} catch (e) {
		console.log(e);
		res.status(500).json({message: e.message});
	}
});

app.post('/generate-from-image', upload.single("image"), async (req, res) => {
	const {prompt} = req.body;
	const base64Image = req.file.buffer.toString("base64");

	try {
		const response = await ai.models.generateContent({
			model: MODEL,
			contents: [
				{ text: prompt, type: "text" },
				{ inlineData: { data: base64Image , mimeType: req.file.mimetype } }
			],
		});

		res.status(200).json({result: response.text});
	} catch (e) {
		console.log(e);
		res.status(500).json({message: e.message});
	}
});

app.post('/generate-from-document', upload.single("document"), async (req, res) => {
	const {prompt} = req.body;
	const base64Document = req.file.buffer.toString("base64");
	
	try {
		const response = await ai.models.generateContent({
			model: MODEL,
			contents: [
				{ text: prompt ?? "Buat ringkasan dari dokumen berikut", type: "text" },
				{ inlineData: { data: base64Document , mimeType: req.file.mimetype } }
			],
		});

		res.status(200).json({result: response.text});
	} catch (e) {
		console.log(e);
		res.status(500).json({message: e.message});
	}
});

app.post('/generate-from-audio', upload.single("audio"), async (req, res) => {
	const {prompt} = req.body;
	const base64Audio = req.file.buffer.toString("base64");

	try {
		const response = await ai.models.generateContent({
			model: MODEL,
			contents: [
				{ text: prompt ?? "Buatkan transkrip dari audio berikut", type: "text" },
				{ inlineData: { data: base64Audio , mimeType: req.file.mimetype } }
			],
		});

		res.status(200).json({result: response.text});
	} catch (e) {
		console.log(e);
		res.status(500).json({message: e.message});
	}
});

app.listen(PORT, () => {
	console.log(`Example app listening on port ${PORT}`);
});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash-lite",
//     contents: "Translate this text from English into Japanese and only show the result: Do you think darkness is your ally, I was born in it, moled by it",
//   });
//   console.log(response.text);
// }

// main();
