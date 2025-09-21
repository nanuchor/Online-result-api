'use strict'

const response = require('../exchange/response')
const service = require('../services/records')

exports.create = async (req, res) => {
    const log = req.context.logger.start(`api/records`)
    try {
        const playlist = await service.create(req.body, req.context)
        log.end()
        return response.data(res, playlist) 

    } catch (err) {
        log.error(err.message)
        log.end()
        return response.failure(res, err.message)
    }
}

exports.getByGameId = async (req, res) => {

    const log = req.context.logger.start(`api/records/get/${req.params.id}`)
    try {
        const playlist = await service.getByGameId(req.params.id, req.context)
        return response.data(res, playlist)
    } catch (err) {
        log.error(err.message)
        log.end()
        return response.failure(res, err.message)
    }
}
exports.get = async (req, res) => {
    const log = req.context.logger.start(`api/records/get`)
    try {
        const playlist = await service.get(req, req.context)
        log.end()
        return response.data(res, playlist)
    } catch (err) {
        log.error(err.message)
        log.end()
        return response.notFound(res, err.message)
    }
}
exports.update = async (req, res) => {
    const log = req.context.logger.start(`api/records/${req.params.id}`)
    try {
        const playlist = await service.update(req.params.id, req.body, res,req.context)
        log.end()
        return response.data(res, playlist)
    } catch (err) {
        log.error(err.message)
        log.end()
        return response.failure(res.err.message)
    }
}

exports.delete = async (req, res) => {
    const log = req.context.logger.start(`api/records/delete${req.params.id}`)
    try {
        const playlist = await service.deleteplaylist(req.params.id, req.context)
        log.end()
        return response.data(res, 'successfully removed')
    } catch (err) {
        log.error(err.message)
        log.end()
        return response.failure(res, err.message)
    }
}