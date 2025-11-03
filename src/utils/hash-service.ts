import {Injectable} from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class HashService {
    async hashPassword(password: string, salt: string) {
        return await bcrypt.hash(password, salt);
    }

    async comparePassword(password: string, hash) {
        return await bcrypt.compare(password, hash)
    }

    async generateSalt() {
        return bcrypt.genSalt(10);
    }
    
    async hashToken(refreshToken: string, salt: string) {
        return await bcrypt.hash(refreshToken, salt);
    }

    async compareToken(refreshToken, hash){
          return await bcrypt.compare(refreshToken, hash)
    }
}