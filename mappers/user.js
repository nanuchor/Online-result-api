'use strict'

// users create mapper
exports.toModel = entity => {

    var model = {
        _id: entity._id,
        role: entity.role,
        isVerified: entity.isVerified,
        userName: entity.userName,
        email: entity.email,
        token: entity.token,

    }

    return model
}

// for verifyUser
exports.toVerifyUser = entity => {
    var model = {
        _id: entity._id,
        isVerified: entity.isVerified,
        userName: entity.userName,
        email: entity.email,
        token: entity.token,
        status: entity.status,
        role: entity.role,
       
    }
  
    return model
}

// for login 
exports.toUser = entity => {
    var model = {
        _id: entity._id,
        role: entity.role,
        isVerified: entity.isVerified,
        userName: entity.userName,
        email: entity.email,
        token: entity.token,
        status: entity.status,
    }
  

    return model
}

// for particular user
exports.toGetUser = entity => {
    var model = {
        _id: entity._id,
        role: entity.role,
        isVerified: entity.isVerified,
        userName: entity.userName,
        email: entity.email,
        status: entity.status,
        role: entity.role,
    
    }
 
   
    return model
}

// for send token
exports.toSendToken = entity => {
    return {
        tempToken: entity.tempToken
    }
}