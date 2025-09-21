"use strict";

const get = async (req, context) => {
  const log = context.logger.start(`services/dashboard/get`);

  const today = new Date();

  const formatDate = (d) =>
    d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // YYYY-MM-DD

  const currentDay = formatDate(today);

  const lastDayObj = new Date(today);
  lastDayObj.setDate(today.getDate() - 1);
  const lastDay = formatDate(lastDayObj);

  const beforeLastDayObj = new Date(today);
  beforeLastDayObj.setDate(today.getDate() - 2);
  const beforeLastDay = formatDate(beforeLastDayObj);

  try {
    const game = await db.game.aggregate([
      { $match: { active: true } },
      {
        $lookup: {
          from: "records",
          let: { gameId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ["$gameId", "$$gameId"]
                }
              }
            },
            {
              $addFields: {
                recordDate: {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: "$date",
                    timezone: "Asia/Kolkata"
                  }
                }
              }
            },
            {
              $match: {
                recordDate: { $in: [currentDay, lastDay, beforeLastDay] }
              }
            },
            { $sort: { timeStamp: -1 } }
          ],
          as: "records"
        }
      },
      {
        $addFields: {
          todayRecord: {
            $first: {
              $filter: {
                input: "$records",
                as: "r",
                cond: { $eq: ["$$r.recordDate", currentDay] }
              }
            }
          },
          yesterdayRecord: {
            $first: {
              $filter: {
                input: "$records",
                as: "r",
                cond: { $eq: ["$$r.recordDate", lastDay] }
              }
            }
          },
          beforeYesterdayRecord: {
            $first: {
              $filter: {
                input: "$records",
                as: "r",
                cond: { $eq: ["$$r.recordDate", beforeLastDay] }
              }
            }
          }
        }
      },
      {
        $addFields: {
          today: {
            $cond: [
              { $ifNull: ["$todayRecord", false] },
              "$todayRecord.result",
              -1
            ]
          },
          yesterday: {
            $cond: [
              { $ifNull: ["$yesterdayRecord", false] },
              "$yesterdayRecord.result",
              -1
            ]
          },
          beforeYesterday: {
            $cond: [
              { $ifNull: ["$beforeYesterdayRecord", false] },
              "$beforeYesterdayRecord.result",
              -1
            ]
          }
        }
      },
      { $sort: { sequence: 1 } },
      {
        $project: {
          _id: 1,
          name: 1,
          table: 1,
          group: 1,
          isRecommend: 1,
          openingTime: 1,
          today: 1,
          yesterday: 1,
          beforeYesterday: 1
        }
      },
    ]);

    log.end();
    return game;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

exports.get = get;
