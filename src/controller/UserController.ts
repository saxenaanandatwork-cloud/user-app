import express from  'express';
import UserService from '../service/UserService';
import UserRepository from '../repository/UserRepository';

const userService = new UserService(new UserRepository());

export const createUser = (req: express.Request, res: express.Response) => {
    const user = req.body;
    console.log(req.body);
    const insertedUser = userService.createUser(user);
    res.json({message: "User Saved Successfully",
        data: insertedUser
    });
};

export const getUsers = (req: express.Request, res: express.Response) => {
    const userList = userService.getUsers();
    
    if(userList.length > 0){
        res.json({message: "Users Fetched Successfully",
            data: userList
        });
    } else {
        res.json({message: "Users Not Found"});
    }
}

export const getUserById = (req: express.Request, res: express.Response) => {
    const userId = req.params["id"];
    const user = userService.getUserById(Number(userId));

    if(user === null || user === undefined){
        res.json({message: "User Not Found"});
    } else{
        res.json({message: "User Fetched Successfully", 
            data: user
        });
    }
}

export const updateUser = (req: express.Request, res: express.Response) => {
    const userId = req.params["id"];    
    const updatedUser = userService.updateUser(Number(userId), req.body);

    if(updatedUser === undefined || updatedUser === null){
        res.json({message: "User Not Found"});
    } else{
        res.json({message: "User Updated Successfully", 
            data: updatedUser
        });
    }
}

export const deleteUser = (req: express.Request, res: express.Response) => {
    const userId = req.params["id"];
    const user = userService.deleteUser(Number(userId));

    if(user === null || user === undefined){
        res.json({message: "User Not Found"});
    } else{
        res.json({message: "User Deleted Successfully", 
            data: user
        });
    }
}