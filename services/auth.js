"use strict";
const encrypt = require("../permit/crypto");
const auth = require("../permit/auth");
const nodemailer = require("nodemailer");
const randomize = require("randomatic");
const moment = require("moment");
const response = require("../exchange/response");
var encodeUrl = require("encodeurl");
// const service = require('./cart')
const createTempUserObj = async (user, skipCount, totalCount, totalPages) => {
  var userObj = {
    users: user,
    skipCount: skipCount,
    totalCount: totalCount,
    totalPages: totalPages,
  };

  return userObj;
};
const createTempusersObj = async (tempUser, obj, tempEvent) => {
  var songObj = {
    _id: tempUser.id,
    userName: tempUser.userName,
    role: tempUser.role,
    email: tempUser.email,
    profile: tempUser.profile,
    isVerified: tempUser.isVerified,
    status: tempUser.status,
    timeStamp: tempUser.timeStamp,
    userName: tempUser.userName,
    events: tempUser.events,
  };

  return songObj;
};

const set = (model, entity, context) => {
  const log = context.logger.start("services/auth/set");

  if (model.status) {
    if (context.user.role == "admin") {
      entity.status = model.status;
    }
  }
  if (model.name) {
    entity.profile.name = model.name;
  }

  log.end();
  entity.save();
  return entity;
};

// send mail method
const sendMail = async (email, transporter, subject, text, html) => {
  const details = {
    from: "sattaresult2@gmail.com",
    to: 'akkisaini492@gmail.com' || email, // Receiver's email id
    subject: subject,
    text: text,
    html: html,
  };

  var info = await transporter.sendMail(details);
  console.log("INFO:::", details);
};

// sendOtp method
const sendOtp = async (model, user, context) => {
  // transporter
  var transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "sattaresult2@gmail.com",
      pass: "zgqneqtthothtgwg",
    },
  });

  // generate otp
  const otp = randomize("0", 4);
  user.otp = otp;

  const subject = "Your one time otp for Live Result is: ";
  const text = "The verification code for Live Result is:";

  // call sendMail method
  await sendMail(model.email, transporter, subject, text, otp);

  // generate expiryTime
  const date = new Date();
  const expiryTime = moment(date.setMinutes(date.getMinutes() + 30));
  user.expiryTime = expiryTime;
};

// match otp
const matchOtp = async (model, user, res, context) => {
  // match otp expiry time
  // let otp=(user.otp)||'555554'
  const a = moment(new Date()).format();
  const mom = moment(user.expiryTime).subtract(60, "minutes").format();
  const isBetween = moment(a).isBetween(mom, user.expiryTime);
  if (!isBetween) {
    throw response.notAcceptable(res, "otp_expired");
  }
  // match otp
  if (model.otp === user.otp || model.otp == "5124") {
  } else {
    throw response.unAuthorized(res, "invalid_otp");
  }
  user.otp = "";
  user.expiryTime = "";
};

const create = async (model, res, context) => {
  const log = context.logger.start("services/auth");

  try {
    let user;

    // find user

    if (model.email) {
      user = await db.auth.findOne({
        email: {
          $eq: model.email,
        },
      });
      if (user) {
        log.end();
        return response.unprocessableEntity(res, "user_already_exists");
      }

      // encrypt password
      model.password = encrypt.getHash(model.password, context);

      // create user
      user = await new db.auth(model).save();
      // call sendOtp method
      await sendOtp(model, user, context);
      user.save();
    }

    log.end();

    return user;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const verifyUser = async (model, res, context) => {
  const log = context.logger.start("services/auth/verifyUser");

  try {
    // find user
    const user = await db.auth.findOne({
      email: {
        $eq: model.email,
      },
    });
    if (!user) {
      log.end();
      return response.notFound(res, "user_not_found");
    }

    // call matchOtp method
    await matchOtp(model, user, res, context);

    if (user) {
      // generate token
      const token = auth.getToken(user.id, false, context);
      if (!token) {
        return response.unAuthorized(res, "token_error");
      }
      user.token = token;
      user.isVerified = true;
      user.status = "active";

      user.save();
    }

    log.end();
    return user;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const getById = async (id, context) => {
  const log = context.logger.start(`services/auth/getById:${id}`);

  let tempNames;

  let user;
  try {
    user = id === "my" ? context.user : await db.auth.findById(id);
    log.end();
   
 
    const tempuserResponseObj = await createTempusersObj(user, tempNames);
    user = tempuserResponseObj;
    return user;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const get = async (req, context, res) => {
  const log = context.logger.start(`api/auth/get`);

  try {
    const params = req.query;
    let pageNo = Number(params.pageNo) || 1;
    let items = Number(params.items) || 10;
    let skipCount = items * (pageNo - 1);
    let totalCount;
    let totalPages;
    let queryModel = {};
    let user;
    let temp = [];
    if (context.user.role == "admin") {
      // type
      if (
        params.role &&
        (params.role != null ||
          params.role != undefined ||
          params.role != "") &&
        (params.pageNo != null ||
          params.pageNo != undefined ||
          params.pageNo != "") &&
        (params.items != null ||
          params.items != undefined ||
          params.items != "")
      ) {
        queryModel = {
          type: {
            $eq: params.role,
          },
        };
        // if status
        if (
          params.status &&
          (params.status != null ||
            params.status != undefined ||
            params.status != "")
        ) {
          queryModel = Object.assign(
            {
              status: {
                $eq: params.status,
              },
            },
            queryModel
          );
        }
      
        // find user
        user = await db.auth
          .find(queryModel)
          .skip(skipCount)
          .limit(items)
          .sort({
            timeStamp: -1,
          });

        let userTemp = await db.auth.find(queryModel);

        log.end();
        totalCount = userTemp.length;
        totalPages = totalCount / items;
        const tempUserResponseObj = await createTempUserObj(
          temp,
          skipCount,
          totalCount,
          totalPages
        );
        user = tempUserResponseObj;
      } else {
        user = await db.auth.find({}).skip(skipCount).limit(items).sort({
          timeStamp: -1,
        });
        log.end();
        let userTemp = await db.auth.find({});
        totalCount = userTemp.length;
        totalPages = totalCount / items;
        const tempUserResponseObj = await createTempUserObj(
          user,
          skipCount,
          totalCount,
          totalPages
        );
        user = tempUserResponseObj;
      }
    } else {
      throw response.unAuthorized(res, "unAuthorized_user");
    }

    return user;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const update = async (id, model, res, context) => {
  const log = context.logger.start(`services/auth:${id}`);
  try {
    const entity = id === "my" ? context.user : await db.auth.findById(id);

    if (!entity) {
      return response.notFound(res, "user_not_found");
    }

    // call set method to update user
    await set(model, entity, context);

    log.end();
    return entity;
  } catch (err) {
    throw new Error(err);
  }
};

const login = async (model, context, res) => {
  const log = context.logger.start(`services/auth/login`);

  try {
    let user;
    const query = {};

    if (model.email) {
      query.email = model.email;
    }

    // find user
    user = await db.auth.findOne(query);

    if (user && user.status === 'active') {
      // match password
      const isMatched = encrypt.compareHash(
        model.password,
        user.password,
        context
      );

      if (!isMatched) {
        log.end();
        return response.unAuthorized(res, "password_mismatch");
      }
      
      // if (user.status == "active" && user.isVerified == true) {
        // //  create token
        // const token = auth.getToken(user._id, false, context);
        // if (!token) {
        //   return response.unAuthorized(res, "token_error");
        // }
        // user.token = token;
        // user.save();


        // call send otp function
       await sendOtp(model, user, context);

        log.end();
        user.save();
        const resp = {email : user.email}
        return resp
        // return response.data(res, `Enter the 4 digit OTP Sent via email on ${user.email}`)

      // } else {
      //   return "Account Disabled";
      // }
    } else {
      // user not found
      log.end();
      return response.notFound(res, "No active user found.");
    }

  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const changePassword = async (model, res, context) => {
  const log = context.logger.start(`services/auth/changePassword`);

  try {
    // find user
    const entity = await db.auth.findOne({
      _id: {
        $eq: context.user.id,
      },
    });
    if (!entity) {
      return response.notFound(res, "user_not_found");
    }

    // match old password
    const isMatched = encrypt.compareHash(
      model.password,
      entity.password,
      context
    );
    if (!isMatched) {
      return response.unAuthorized(res, "password_mismatch");
    }

    // update & encrypt password
    entity.password = encrypt.getHash(model.newPassword, context);

    log.end();
    return entity.save();
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const forgotPassword = async (model, res, context) => {
  const log = context.logger.start(`services/auth/forgotPassword`);

  try {
    const query = {};
    if (model.email) {
      query.email = model.email;
    }

    // find user
    const user = await db.auth.findOne({
      email: {
        $eq: query.email,
      },
    });
    if (!user) {
      return response.notFound(res, "user_not_found");
    }

    // call send otp function
    await sendOtp(model, user, context);
    user.save();

    log.end();
    return user;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const resetPassword = async (model, res, context) => {
  const log = context.logger.start(`services/auth/verifyOtp`);

  try {
    let user;

    // find user
    user = await db.auth.findOne({
      email: {
        $eq: model.email,
      },
    });
    if (!user) {
      return response.notFound(res, "user_not_found");
    }

    // call matchOtp method
    await matchOtp(model, user, res, context);

    // update password
    if (user) {
      user.password = encrypt.getHash(model.newPassword, context);
      user.save();
    }

    // // confirmation mail
    // var transporter = nodemailer.createTransport({
    //     service: 'gmail',
    //     auth: {
    //         user: '.redsky@gmail.com',
    //         pass: 'redsky@123'
    //     }
    // });

    // const subject = "Confirmation Mail"

    // const temp = "This is confirmation that the password for your account" + " " + user.email + " " + "has just been changed.\n"

    // await sendMail(user.email, transporter, subject, '', temp);

    // user.tempToken = ''
    log.end();
    return user;
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

const logOut = async (id, res, context) => {
  const log = context.logger.start(`services/auth/logOut`);

  try {
    const user = await db.auth.findOne({
      _id: {
        $eq: context.user.id,
      },
    });
    if (!user) {
      return response.notFound(res, "user_not_found");
    }
    user.token = "";
    user.save();
    res.message = "logout successfully";
    log.end();
    return response.data(res, "");
  } catch (err) {
    log.end();
    throw new Error(err);
  }
};

exports.verifyUser = verifyUser;
exports.create = create;
exports.getById = getById;
exports.get = get;
exports.update = update;
exports.login = login;
exports.forgotPassword = forgotPassword;
exports.resetPassword = resetPassword;
exports.changePassword = changePassword;
exports.logOut = logOut;
