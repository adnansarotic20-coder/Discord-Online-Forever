const Eris = require("eris");
const keep_alive = require('./keep_alive.js');

const bot = new Eris(process.env.token);

bot.on("ready", () => {
  console.log("Online i status je postavljen!");
  bot.editStatus("online", {
    name: "Custom Status",
    type: 4,
    state: "Best Supplier .gg/rsl13"
  });
});

bot.on("error", (err) => {
  console.error(err);
});

bot.connect();
