import { Controller, Get, Inject, Query } from "@nestjs/common";
import { UserService } from "./users.service";

@Controller('users')
export class UserController {
    constructor(@Inject(UserService) private readonly userService: UserService) {}    

    @Get()
    async getUsers(@Query('skip') skip?: number, @Query('limit') limit?: number) {
        return this.userService.findAll(skip, limit);
    }
}