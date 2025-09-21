"use strict";
var schedule = require("node-schedule");

schedule.scheduleJob("0 0 0 * * *", () => {
  createEverydayRecord();
});

const createEverydayRecord = async () => {
  let games = await db.game.find();

  const currentDayRecord = games.map((element) => {
    return {
      result: -1,
      gameId: element._id,
      date: new Date(),
    };
  });
  
  await db.records.insertMany(currentDayRecord);
};
