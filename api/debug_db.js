require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Place = require("./models/Place");
const connectWithDB = require("./config/db");

// Override console.log to print full object depth
const originalLog = console.log;
console.log = (...args) => {
  args.forEach(arg => {
    if (typeof arg === 'object') {
      originalLog(require('util').inspect(arg, { showHidden: false, depth: null, colors: true }));
    } else {
      originalLog(arg);
    }
  });
};

const debug = async () => {
  await connectWithDB();
  
  console.log("--- USERS ---");
  const users = await User.find();
  console.log(users);

  console.log("\n--- PLACES ---");
  const places = await Place.find();
  console.log(places);

  process.exit();
};

debug();
