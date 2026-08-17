const express = require('express');
const app = express();
const port = 3000;

app.disable('x-powered-by');

app.get('/', (req, res) => {
    res.json({ message: "hello from inside the docker container!" });
});

app.listen(port, "0.0.0.0", () => {
    console.log(`application is running on http://localhost:${port}`);
});
