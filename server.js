// Day 7 - Motivational Quotes API
import http from "http";

const quotes = [
  "Believe in yourself and all that you are.",
  "Every day is a second chance.",
  "Code. Debug. Repeat.",
  "Push yourself, because no one else is going to do it for you.",
  "Stay hungry, stay foolish.",
  "Dream it. Wish it. Do it.",
  "Success doesn’t come from what you do occasionally, but what you do consistently."
];

const server = http.createServer((req, res) => {
  if (req.url === "/quote") {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ quote: randomQuote }));
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Visit /quote to get a random motivational quote 💡");
  }
});

const PORT = 7007
server.listen(PORT, () => {
  console.log(`🚀 Motivational Quotes API running at http://127.0.0.1:${PORT}`);
});
