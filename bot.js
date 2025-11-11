const mineflayer = require('mineflayer')
const { pathfinder, goals } = require('mineflayer-pathfinder')
const { GoalFollow } = goals
const queryCohere = require('./LLM.js') // Import the Cohere query function
import { config } from 'dotenv'

config() // Load environment variables from .env file

const bot = mineflayer.createBot({
  host: 'localhost',
  port: 25565,
  username: 'BotName',
  version: '1.21.4' // 👈 match this with your server version
})

bot.loadPlugin(pathfinder)

bot.once('spawn', () => {
  bot.chat('I am ready!')
})

bot.on('chat', async (username, message) => {
  if (username === bot.username) return
  const player = bot.players[username]?.entity

  if (!player) {
    bot.chat("I can't see you!")
    return
  }

  if (message === 'follow me') {
    bot.chat(`Okay ${username}, I will follow you!`)
    const goal = new GoalFollow(player, 1) // 1 block distance
    bot.pathfinder.setGoal(goal, true)     
  }

  if (message === 'stop') {
    bot.chat("Stopping.")
    bot.pathfinder.setGoal(null) // stop following
  }
  else{
    console.log( queryCohere(message));
    const response = await queryCohere(message);
    bot.chat(response);
  }
})
