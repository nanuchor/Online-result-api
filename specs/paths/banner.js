module.exports = [
    {
        url: '/',
        get: {
            summary: 'Search',
            description: 'get game list',
            parameters: [
            //     {
            //     in: 'header',
            //     name: 'x-access-token',
            //     description: 'token to access api',
            //     required: true,
            //     type: 'string'
            // },
            {
                in: 'query',
                name: 'pageNo',
                description: 'get  game',
                required: false,
                type: 'number'
            },
            {
                in: 'query',
                name: 'items',
                description: 'get game',
                required: false,
                type: 'number'
            },
            {
                in: 'query',
                name: 'status',
                description: 'active or inActive',
                required: false,
                type: 'string'
            },
            {
                in: 'query',
                name: 'type',
                description: 'game/artist/album',
                required: false,
                type: 'string'
            },
            {
                in: 'query',
                name: 'isRecommended',
                description: 'false/true',
                required: false,
                type: 'string'
            },
            {
                in: 'query',
                name: 'userId',
                description: 'user id',
                required: false,
                type: 'string'
            },

        ],
            responses: {
                default: {
                    description: 'Unexpected error',
                    schema: {
                        $ref: '#/definitions/Error'
                    }
                }
            }
        },
        post: {
            summary: 'Create',
            description: 'Create Record',
            parameters: [
                    {
                    in: 'header',
                    name: 'x-access-token',
                    description: 'token to access api',
                    required: true,
                    type: 'string'
                },
  
            {
                in: 'body',
                name: 'body',
                description: 'Model of result add',
                required: true,
                schema: {
                    $ref: '#/definitions/recordsCreateReq'
                },

            }],
            responses: {
                default: {
                    description: 'Unexpected error',
                    schema: {
                        $ref: '#/definitions/Error'
                    }
                }
            }
        }
    },
    {
        url: '/{id}',
        get: {
            summary: 'Get',
            description: 'get game by Id',
            parameters: [
            //     {
            //     in: 'header',
            //     name: 'x-access-token',
            //     description: 'token to access api',
            //     required: true,
            //     type: 'string'
            // },
            {
                in: 'path',
                name: 'id',
                description: 'gameId',
                required: false,
                type: 'string'
            },
            {
                in: 'query',
                name: 'userId',
                description: 'user id',
                required: false,
                type: 'string'
            },

            ],
            responses: {
                default: {
                    description: 'Unexpected error',
                    schema: {
                        $ref: '#/definitions/Error'
                    }
                }
            }

        },


        put: {
            summary: 'Update game',
            description: 'update game details',
            parameters: [
                {
                in: 'header',
                name: 'x-access-token',
                description: 'token to access api',
                required: true,
                type: 'string'
            },
            {
                in: 'path',
                name: 'id',
                description: 'gameId',
                required: true,
                type: 'string'
            },
            {
                in: 'body',
                name: 'body',
                description: 'Model of game update',
                required: true,
                schema: {
                    $ref: '#/definitions/gameUpdateReq'
                }
            }
            ],
            responses: {
                default: {
                    description: {
                        schema: {
                            $ref: '#/definitions/Error'
                        }
                    }
                }
            }
        }
    },
    {
        url: '/delete/{id}',
        delete: {
            summary: 'delete',
            description: ' delete by Id',
            parameters: [{
                in: 'header',
                name: 'x-access-token',
                description: 'token to access api',
                required: true,
                type: 'string'
            },
            {
                in: 'path',
                name: 'id',
                description: 'gameId',
                required: true,
                type: 'string'
            }
            ],
            responses: {
                default: {
                    description: 'Unexpected error',
                    schema: {
                        $ref: '#/definitions/Error'
                    }
                }
            }
        }
    }




]