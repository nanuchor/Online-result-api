module.exports = [
    {
        url: '/',
        get: {
            summary: 'Monthly',
            description: 'Get records of all games for the current month.',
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
                    name: 'status',
                    description: 'Game status (active/inActive)',
                    required: false,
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
            description: 'Get all records by gameID',
            parameters: [
                {
                    in: 'path',
                    name: 'id',
                    description: 'Game Id',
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
                    description: 'Record Id',
                    required: true,
                    type: 'string'
                },
                {
                    in: 'body',
                    name: 'body',
                    description: 'Model of update existing record no.',
                    required: true,
                    schema: {
                        $ref: '#/definitions/recordsUpdateReq'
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
            description: 'Delete a record by Id',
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
                description: 'Record Id',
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