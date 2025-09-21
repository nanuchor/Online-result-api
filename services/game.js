'use strict'

var encodeUrl = require('encodeurl')
const response = require('../exchange/response')

// const createTempGameObj = async (temp, skipCount, totalCount, totalPages) => {
//     var gameObj = {

//         game: temp,
//         totalCount: totalCount,
//         totalPages: totalPages,

//         skipCount: skipCount,

//     }

//     return gameObj;
// }

const createTempGameObj = async (game, tempNames, totalCount) => {
    var gameObj = {
        id: game.id,
        isRecommended: game.isRecommended,
        name: game.name,
        typeGame: game.typeGame,
        status: game.status,
        timeStamp: game.timeStamp
    }

    return gameObj;
}

const set = (model, entity, context) => {
    const log = context.logger.start('services/game/set')
    try {
        if (model.image) {
            if (model.image.url) {
                entity.image.url = encodeUrl(model.image.url)
            }
            if (model.image.thumbnail) {
                entity.image.thumbnail = model.image.thumbnail
            }
            if (model.image.resize_url) {
                entity.image.resize_url = encodeUrl(model.image.resize_url)
            }
            if (model.image.resize_thumbnail) {
                entity.image.resize_thumbnail = model.image.resize_thumbnail
            }

        }

        if (model.name) {
            entity.name = (model.name).toLowerCase()
        }
        if (model.table) {
            entity.table = (model.table).toLowerCase()
        }
        if (model.sequence) {
            entity.sequence = (model.sequence)
        } 
        if (model.openingTime) {
            entity.openingTime = (model.openingTime)
        }   
        if(typeof model.active == "boolean"){
            entity.active = model.active
        }
        
        log.end()
        return entity
    } catch (err) {
        throw new Error(err)
    }
}
const create = async (model, context) => {
    const log = context.logger.start(`services/game`)

    try {
        let game
        let name = (model.name).toLowerCase()
        if (name) {

            // find game
            game = await db.game.findOne({
                'name': {
                    $eq: name
                }
            })

            if (game) {
                log.end()
                throw new Error('game already exist')

            } else {
                game = await new db.game(model).save()
            }


            log.end()
            return game
        }
    } catch (err) {
        log.end()
        throw new Error(err)
    }
}


const update = async (id, model, context) => {
    const log = context.logger.start(`services/game:${id}`)
    try {

        const entity = await db.game.findById(id)

        if (!entity) {
            throw new Error('invalid user')
        }

        // call set method to update user
        await set(model, entity, context)

        log.end()
        return entity.save()
    } catch (err) {
        throw new Error(err)
    }
}

const getById = async (id, req, context) => {
    const log = context.logger.start(`services/game/getById:${id}`)
    try {
        let params = req.query
        let record = await db.game.findById(id)

        log.end()
        return record
    } catch (err) {
        log.end()
        throw new Error(err)
    }
}
// new function
const get = async (req, context) => {
    const log = context.logger.start(`services/game/get`)

    try {
        let params = req.query;
        let pageNo = Number(params.pageNo) || 1
        let items = Number(params.items) || 10
        let skipCount = items * (pageNo - 1)
        let totalCount
        let totalPages

        let game = await db.game.find(params).sort('sequence');
        // let  gameTemp = await db.game.find({})
        // totalCount = game.length 
        // totalPages = totalCount / items
        // const tempgameResponseObj = await createTempGameObj(game, skipCount, totalCount, totalPages)
        // game = tempgameResponseObj


        log.end()
        return game

    } catch (err) {
        log.end()
        throw new Error(err)
    }
}


const deleteGame = async (id, context, res) => {
    const log = context.logger.start(`services/game/delete:${id}`)
    try {
        const response = await db.game.findByIdAndRemove(id)
        log.end()
        return response
    } catch (err) {
        log.end()
        throw new Error(err)
    }
}

exports.create = create
exports.getById = getById
exports.get = get
exports.update = update
exports.deleteGame = deleteGame

