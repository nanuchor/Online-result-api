'use strict'

const response = require('../exchange/response')
const service = require('../services/game')

exports.create = async (req, res) => {
    const log = req.context.logger.start(`api/game`)
    try {
        const game = await service.create(req.body, req.context)
        log.end()
        return response.data(res, game) 

    } catch (err) {
        log.error(err.message)
        log.end()
        return response.failure(res, err.message)
    }
}

exports.getById = async (req, res) => {
    const log = req.context.logger.start(`api/game/get/${req.params.id}`)
    try {
        const game = await service.getById(req.params.id,req, req.context)
        return response.data(res, game)
    } catch (err) {
        log.error(err.message)
        log.end()
        return response.failure(res, err.message)
    }
}
exports.get = async (req, res) => {
    const log = req.context.logger.start(`api/game/get`)
    try {
        const game = await service.get(req, req.context)
        log.end()
        return response.data(res, game)
    } catch (err) {
        log.error(err.message)
        log.end()
        return response.failure(res.err.message)
    }
}
exports.update = async (req, res) => {
    const log = req.context.logger.start(`api/game/${req.params.id}`)
    try {
        const game = await service.update(req.params.id, req.body, req.context)
        log.end()
        return response.data(res, game)
    } catch (err) {
        log.error(err.message)
        log.end()
        return response.failure(res.err.message)
    }
}

exports.delete = async (req, res) => {
    const log = req.context.logger.start(`api/game/delete${req.params.id}`)
    try {
        const game = await service.deleteGame(req.params.id, req.context)
        log.end()
        return response.data(res, 'successfully removed')
    } catch (err) {
        log.error(err.message)
        log.end()
        return response.failure(res, err.message)
    }
}