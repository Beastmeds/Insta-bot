const { IgApiClient } = require("instagram-private-api");
const fs = require("fs");
const commands = require("./commands");
const config = require("./config.json");

const ig = new IgApiClient();

async function start() {
  ig.state.generateDevice(config.username);

  await ig.account.login(config.username, config.password);
  console.log("✅ Bot eingeloggt");

  setInterval(async () => {
    const inbox = await ig.feed.directInbox().items();

    for (const thread of inbox) {
      const msg = thread.items[0];
      if (!msg || msg.item_type !== "text") continue;

      if (msg.seen_at) continue;

      const text = msg.text.toLowerCase().trim();
      const reply = commands[text];

      if (reply) {
        await ig.entity.directThread(thread.thread_id)
          .broadcastText(reply());
      }
    }
  }, 5000);
}

start();
