import { User } from "../model/User";

class UserRepository {

    private userList: User[];       //User from User.ts in model

    public constructor() {
        this.userList = [];
    }

    public createUser(user: User): User{
        this.userList.push(user);
        return user;
    }

    public getUsers(): User[]{
        return this.userList;
    }

    public getUserById(userId: number): User | null{
        for(let i = 0; i < this.userList.length; i++){
            if(this.userList[i].id === userId){
                return this.userList[i];
            }
        }
        return null;
    }

    public updateUser(userId: number, user: User): User | null{
        for(let i= 0; i < this.userList.length; i++){
            if(this.userList[i].id === userId){
                this.userList[i].name = user.name;
                console.log(this.userList[i]);
                return this.userList[i];
            }
        }
        return null;
    }

    public deleteUser(userId: number): User | null{
        let deletedUser = null;
        for(let i = 0; i < this.userList.length; i++){
            if(this.userList[i].id === userId){
                deletedUser = this.userList.splice(i, 1)[0];
            }
        }
        return deletedUser;
    }
}

export default UserRepository;