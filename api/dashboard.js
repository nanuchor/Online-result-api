'use strict'

const response = require('../exchange/response')
const service = require('../services/dashboard')


exports.get = async (req, res) => {
    const log = req.context.logger.start(`api/dashboard/get`)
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
