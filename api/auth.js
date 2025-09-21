"use strict";

const response = require("../exchange/response");
const service = require("../services/auth");
const mapper = require("../mappers/user");

exports.create = async (req, res) => {
  const log = req.context.logger.start(`api/auth`);

  try {
    const user = await service.create(req.body, res, req.context);
    log.end();
    return response.data(res, mapper.toModel(user));
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};

exports.verifyUser = async (req, res) => {
  const log = req.context.logger.start(`api/auth/verifyUser`);

  try {
    const user = await service.verifyUser(req.body, res, req.context);
    log.end();
    return response.data(res, mapper.toVerifyUser(user));
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};

exports.getById = async (req, res) => {
  const log = req.context.logger.start(`api/auth/getById/${req.params.id}`);

  try {
    const user = await service.getById(req.params.id, req.context);
    log.end();
    return response.data(res, user);
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};

exports.get = async (req, res) => {
  console.log("requestcontext:", req);
  const log = req.context.logger.start(`api/auth/get`);

  try {
    console.log("requestcontext:", req.context);
    const user = await service.get(req, req.context, res);
    log.end();
    return response.data(res, user);
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};

exports.update = async (req, res) => {
  const log = req.context.logger.start(`api/auth/${req.params.id}`);

  try {
    const user = await service.update(
      req.params.id,
      req.body,
      res,
      req.context
    );
    log.end();
    return response.data(res, mapper.toGetUser(user));
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};

exports.login = async (req, res) => {
  const log = req.context.logger.start(`api/auth/login`);

  try {
    const user = await service.login(req.body, req.context, res);
    log.end();
    return response.data(res, mapper.toModel(user));
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};

exports.changePassword = async (req, res) => {
  const log = req.context.logger.start(`api/auth/changePassword`);

  try {
    const user = await service.changePassword(req.body, res, req.context);
    log.end();
    return response.data(res, "password_changed_successfully");
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};

exports.forgotPassword = async (req, res) => {
  const log = req.context.logger.start(`api/auth/forgotPassword`);

  try {
    const user = await service.forgotPassword(req.body, res, req.context);
    log.end();
    return response.data(res, "otp_send_successfully");
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};
exports.resetPassword = async (req, res) => {
  const log = req.context.logger.start(`api/auth/verifyOtp`);

  try {
    const user = await service.resetPassword(req.body, res, req.context);
    log.end();
    return response.data(res, "password_changed_successfully");
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};

exports.logOut = async (req, res) => {
  const log = req.context.logger.start(`api/auth/logout`);

  try {
    const user = await service.logOut(req.params.id, res, req.context);
    log.end();
    return response.data(res, mapper.toModel(user));
  } catch (err) {
    log.error(err.message);
    log.end();
    return response.notFound(res, err.message);
  }
};
