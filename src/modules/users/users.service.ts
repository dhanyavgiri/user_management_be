import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "./schemas/user.schema";
import { Model } from "mongoose";

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async findAll(skip: number = 0, limit: number = 20): Promise<{ data: User[]; total: number }> {
        try {
            const [data, total] = await Promise.all([
                this.userModel.find().skip(skip).limit(limit).exec(),
                this.userModel.countDocuments()
            ])
            return { data, total };
        }
        catch (error) {
            throw new InternalServerErrorException(error)
        }
    }

    async seedUsers(users: User[]) {
        return this.userModel.insertMany(users);
    }

}