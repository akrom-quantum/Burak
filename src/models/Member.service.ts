import { MemberType } from "../libs/enums/member.enum";
import Errors, { HttpCode, Message } from "../libs/Errors";
import { Member, MemberInput } from "../libs/types/member";
import MemberModel from "../schema/Member.model";

class MemberService {
    private readonly memmberModel;

    constructor() {
        this.memmberModel = MemberModel;
    }

    public async processSignup(input: MemberInput): Promise<Member>  {
        const exist = await this.memmberModel
            .findOne({memberType: MemberType.RESTAURANT})
            .exec(); 

        console.log("Exist:", exist);

        if(exist) throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
            try{
            const result = await this.memmberModel.create(input);
            result.memberPassword = "";
            return result;
        }   catch {
            throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
        }
    }
}

export default MemberService;