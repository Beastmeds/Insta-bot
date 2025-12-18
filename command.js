module.exports = {
  help: () => 
    "📜 Befehle:\nhelp\ninfo\nping\nzeit",

  info: () => 
    "🤖 Instagram Command Bot\nMade with ❤️",

  ping: () => 
    "🏓 Pong!",

  zeit: () => 
    `🕒 ${new Date().toLocaleTimeString("de-DE")}`
};
