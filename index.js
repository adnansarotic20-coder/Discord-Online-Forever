const Eris = require("eris");
const keep_alive = require('./keep_alive.js');

const bot = new Eris(process.env.token);

function postaviStatus() {
  bot.shards.forEach((shard) => {
    shard.sendWS(3, {
      since: null,
      activities: [
        {
          name: "Custom Status",
          type: 4,
          state: "Best Supplier .gg/rsl13",
          emoji: null // Ako treba emoji, stavi: { name: "🔥" }
        }
      ],
      status: "online", // Može i "dnd" ili "idle"
      afk: false
    });
  });
  console.log("Custom status poslan preko WebSocketa!");
}

bot.on("ready", () => {
  postaviStatus();
  // Ponovo šalje svakih 5 minuta za svaki slučaj
  setInterval(postaviStatus, 5 * 60 * 1000);
});

bot.on("shardResume", () => {
  postaviStatus();
});

bot.on("error", (err) => {
  console.error(err);
});

bot.connect();
