'use strict'

const fs = require('fs')
const specs = require('../specs')
const api = require('../api')
var auth = require('../permit')
const validator = require('../validators')
const bodyParser = require('body-parser');
const multer = require('multer');

var multipart = require('connect-multiparty')
var multipartMiddleware = multipart()

var multerUpload = multer({ dest: 'public/files' });


const configure = (app, logger) => {
    const log = logger.start('settings:routes:configure')

    app.get("/api/health", (req, res) => {
        res.status(200).send("OK");
    });

    app.get('/specs', function (req, res) {
        fs.readFile('./public/specs.html', function (err, data) {
            if (err) {
                return res.json({
                    isSuccess: false,
                    error: err.toString()
                })
            }
            res.contentType('text/html')
            res.send(data)
        })
    })



    app.get('/api/specs', function (req, res) {
        res.contentType('application/json')
        res.send(specs.get())
    })


    // .......................auth routes..............................
    app.get('/api/dashboard', auth.context.builder, api.dashboard.get);

    app.get('/api/auth', auth.context.builder, auth.context.requiresToken, api.auth.get);

    app.post('/api/auth/verifyUser', auth.context.builder, api.auth.verifyUser);
    app.post('/api/auth', auth.context.builder, validator.auth.canCreate, api.auth.create);

    app.get('/api/auth/:id', auth.context.builder, auth.context.requiresToken, validator.auth.getById, api.auth.getById);
    app.put('/api/auth/:id', auth.context.builder, auth.context.requiresToken, validator.auth.update, api.auth.update);
    app.post('/api/auth/login', auth.context.builder, validator.auth.login, api.auth.login);

    app.post('/api/auth/forgotPassword', auth.context.builder, validator.auth.forgotPassword, api.auth.forgotPassword);
    app.post('/api/auth/resetPassword', auth.context.builder, api.auth.resetPassword);

    app.post('/api/auth/changePassword', auth.context.builder, auth.context.requiresToken, validator.auth.changePassword, api.auth.changePassword);
    app.post('/api/auth/logOut', auth.context.builder, auth.context.requiresToken, api.auth.logOut)


    // -------------- no result -------------------------------
    app.post('/api/game', auth.context.builder, auth.context.requiresToken, api.game.create);
    app.get('/api/game', auth.context.builder, auth.context.requiresToken, api.game.get);
    app.get('/api/game/:id', auth.context.builder, auth.context.requiresToken, api.game.getById);
    app.put('/api/game/:id', auth.context.requiresToken, api.game.update);
    app.delete('/api/game/delete/:id', auth.context.requiresToken, api.game.delete);


    app.post('/api/records', auth.context.builder, auth.context.requiresToken, api.records.create);
    app.get('/api/records', auth.context.builder, api.records.get);
    app.get('/api/records/:id', auth.context.builder, api.records.getByGameId);
    app.put('/api/record/:id', auth.context.requiresToken, api.records.update);
    app.delete('/api/record/delete/:id', auth.context.requiresToken, api.records.delete);


    log.end()
}
exports.configure = configure
