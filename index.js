const Eris = require("eris");
const keep_alive = require('./keep_alive.js');

console.log("Skripta se pokrece...");

const bot = new Eris(process.env.token);

function postaviStatus() {
  bot.shards.forEach((shard) => {
    if (shard.ws && shard.ws.readyState === 1) {
      shard.sendWS(3, {
        since: null,
        activities: [
          {
            name: "Custom Status",
            type: 4,
            state: "Best Supplier .gg/rsl13",
            emoji: null
          }
        ],
        status: "online",
        afk: false
      });
      console.log("Custom status poslan preko WebSocketa!");
    }
  });
}

// Hvata direktan READY paket od Discorda, ne ceka Eris da ucita servere
bot.on("rawWS", (packet) => {
  if (packet.t === "READY") {
    console.log("Discord READY primljen!");
    setTimeout(postaviStatus, 3000);
  }
});

// Za svaki slucaj osvjezava status svakih 5 minuta
setInterval(postaviStatus, 5 * 60 * 1000);

bot.on("error", (err) => {
  console.error("Greska:", err);
});

bot.connect();
