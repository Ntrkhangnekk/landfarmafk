const mineflayer = require('mineflayer');
const readline = require('readline');
const { spawn } = require('child_process');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Hàm tạo bot
function createBot(username) {
  const bot = mineflayer.createBot({
    host: 'landfarm.id.vn', // đổi IP server ở đây
    port: 25606,
    username: username
  });

  bot.once('spawn', () => {
    console.log(`[✅] Bot ${username} đã vào server, sẽ thoát sau 2 giây...`);
  });

  bot.on('end', (reason) => {
    console.log(`[❌] Bot ${username} bị disconnect.`);
    console.log(`    Lý do: ${reason}`);
  });

  bot.on('kicked', (reason, loggedIn) => {
    console.log(`[⚠️] Bot ${username} bị kick.`)
    console.log(`    Lý do: ${JSON.stringify(reason)}`)
    console.log(`    Đã login: ${loggedIn}`)
})


  bot.on('error', (err) => {
    console.log(`[💥] Bot ${username} bị lỗi:`, err.message);
  });
}

// Lệnh nhập
rl.on('line', (input) => {
  if (input.startsWith('!addplayer')) {
    const args = input.split(' ')[1];
    if (!args) return console.log('❌ Sai cú pháp! Ví dụ: !addplayer 2|TestBot');
    const [amountStr, name] = args.split('|');
    const amount = parseInt(amountStr);

    if (!amount || !name) return console.log('❌ Sai cú pháp! Ví dụ: !addplayer 2|TestBot');

    for (let i = 1; i <= amount; i++) {
      createBot(`${name}${i}`);
    }
  }

  if (input === '!reload') {
    console.log('🔄 Restart script...');
    rl.close();
    spawn(process.argv[0], [path.resolve(__filename)], {
      stdio: 'inherit'
    });
    process.exit();
  }
});
