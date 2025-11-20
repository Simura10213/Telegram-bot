const { Telegraf } = require("telegraf");

const bot = new Telegraf("8517389395:AAHQ1Kl06YNhcGuYIFC7iklY5Ftu96loP-U");

// 10 ta kino ro'yxati
const movies = [
  { title: "yashil ekran mem", video: "movie.mp4" },
  { title: "4buseer zapal", video: "4buseer.jpg" },
  { title: "Abduvosit bomj rasmi", video: "abdulvosit.jpg" },
  { title: "Azamatik Lunatik", video: "azamat.jpg" },
  { title: "Kal toga", video: "kal.jpg" },
  { title: "Ivan Zolo", video: "Ivan.jpg" },
  { title: "Joker", video: "joker.mp4" },
  { title: "Matrix", video: "matrix.mp4" },
  { title: "Gladiator", video: "gladiator.mp4" },
  { title: "Harry Potter", video: "harry.mp4" },
];

bot.start((ctx) => {
  ctx.reply("Assalomu alaykum! 1 dan 10 gacha raqam yuboring — kino chiqib beradi 🎬");
});

// Raqam yuborganda kino chiqarish
bot.on("text", (ctx) => {
  const num = parseInt(ctx.message.text);

  if (!isNaN(num) && num >= 1 && num <= movies.length) {
    const movie = movies[num - 1];

    ctx.reply(`🎥 Kino: ${movie.title}`);
    ctx.replyWithVideo({ source: movie.video });
  } else {
    ctx.reply("1 dan 10 gacha raqam yuboring.");
  }
});

bot.launch();
console.log("Bot ishga tushdi...");

