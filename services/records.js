"use strict";
const mongoose = require("mongoose");

const ObjectId = mongoose.Types.ObjectId;
const response = require("../exchange/response");
// const createTemprecordsObj = async (records, skipCount) => {
//     var recordsObj = {
//         records: records,

//         skipCount: skipCount,

//     }

//     return recordsObj;
// }

const set = (model, entity, context) => {
  const log = context.logger.start("services/records/set");
  try {
    if (model.name) {
      entity.name = model.name;
    }
    if (model.song && model.isRemoved != "true") {
      entity.songs.push({
        _id: model.song._id,
      });
    }
    if (model.userId) {
      entity.userId = model.userId;
    }
    if (model.isRemoved == "true") {
      for (var i = 0; i < entity.songs.length; i++) {
        if (entity.songs[i]._id == model.song._id) {
          entity.songs.splice(i, 1);
        }
      }
      // entity.songs.splice({
      //     _id: model.song._id
      // })
    }

    log.end();
    return entity.save();
  } catch (err) {
    throw new Error(err);
  }
};

const create = async (model, context) => {
  const log = context.logger.start(`services/records`);

  try {
    let records;
    const record = await db.records.update({
      gameId: model.gameId, date: model.date
      },
      {
        "$set":model
      },
      { upsert: true});
      console.log('Record Modal', model, record)

    log.end();
    return records;

  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const update = async (id, model, res, context) => {
  const log = context.logger.start(`services/records:${id}`);
  let isMatch = "false";
  try {
    const entity = await db.records.findById(id);

    if (!entity) {
      throw new Error("invalid user");
    }
    if (model.song._id) {
      for (let songId of entity.songs) {
        if (
          model.isRemoved != "true" ||
          model.isRemoved == undefined ||
          model.isRemoved == null
        ) {
          //     if (songId._id == model.song._id) {
          //         entity.songs.splice(songId)
          //     }
          // }
          // else{
          if (songId._id == model.song._id) {
            // songId._id == model.song._id
            isMatch = "true";
          }
        }
      }
      if (isMatch == "true") {
        return response.unprocessableEntity(res, "song_already_exists");
      }
    }
    // call set method to update user
    await set(model, entity, context);

    log.end();
    return entity;
  } catch (err) {
    throw new Error(err);
  }
};

const getByGameId = async (id, context) => {
  const log = context.logger.start(`services/records/getByGameId:${id}`);

  try {

    let records = await db.records.find({'gameId':id}, {result:1, date:1});

    log.end();
    return records;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const get = async (req, context) => {
  const log = context.logger.start(`services/records/get`);
  // const params = req.query;

  // let pageNo = Number(params.pageNo) || 1;
  // let items = Number(params.items) || 10;
  // let skipCount = items * (pageNo - 1);
  let monthFirstDate = new Date();
  monthFirstDate.setHours(0,0,0,0);
  monthFirstDate.setDate(1);
  try {
    let records = await db.records.find({date:{$gte: monthFirstDate}}).populate("gameId");

    return records;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const deleterecords = async (id, context, res) => {
  const log = context.logger.start(`services/records/delete:${id}`);
  try {
    const records = await db.records.findByIdAndRemove(id);
    log.end();
    return records;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

exports.create = create;
exports.getByGameId = getByGameId;
exports.get = get;
exports.update = update;
exports.deleterecords = deleterecords;
