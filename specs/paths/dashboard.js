module.exports = [
    {
        url: '/',
        get: {
            summary: 'Data',
            description: 'Get Dashboard Data',
        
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





]