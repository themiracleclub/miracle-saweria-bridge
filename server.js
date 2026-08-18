const express = require("express");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
	res.json({
		ok: true,
		service: "Miracle Saweria Bridge"
	});
});

app.post("/saweria/webhook", (req, res) => {
	console.log("Saweria webhook received:");
	console.log(req.body);

	res.json({
		ok: true
	});
});

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
