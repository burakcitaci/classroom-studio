import { randomBytes, randomUUID, scrypt as scryptCallback, createHash, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { Injectable, BadRequestException, ConflictException, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { z } from 'zod';
import { berlinSchools, countries, federalStates } from '../../../../libs/contracts/src/teacher-options';
import { StudioStore } from '../persistence/studio-store';
import { check } from '../http/validation';

const scrypt = promisify(scryptCallback);
const registerSchema = z.strictObject({
  fullName: z.string().trim().min(2).max(160),
  email: z.email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(1).max(256),
  subject: z.string().trim().max(120).optional(),
  countryCode: z.enum(countries),
  federalStateCode: z.enum(federalStates).nullable(),
  schoolName: z.string().trim().max(200).nullable(),
});
const loginSchema = z.strictObject({
  email: z.email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().max(256),
  remember: z.boolean().default(false),
});
type Teacher = { id: string; email: string; fullName: string; subject: string | null; countryCode: string; federalStateCode: string | null; schoolName: string | null };

@Injectable()
export class PostgresTeacherAuth {
  constructor(private readonly store: StudioStore) {}

  private async hashPassword(password: string, salt = randomBytes(16).toString('hex')) {
    const derived = (await scrypt(password, salt, 64)) as Buffer;
    return salt + ':' + derived.toString('hex');
  }

  private async verifyPassword(password: string, stored: string) {
    const [salt, expectedHex] = stored.split(':');
    if (!salt || !expectedHex || expectedHex.length !== 128) return false;
    const actual = (await scrypt(password, salt, 64)) as Buffer;
    const expected = Buffer.from(expectedHex, 'hex');
    return expected.length === actual.length && timingSafeEqual(actual, expected);
  }

  async register(body: unknown) {
    const input = check(registerSchema, body);
    if (input.countryCode === 'DE' && (!input.federalStateCode || !input.schoolName))
      throw new BadRequestException('Select a federal state and school.');
    if (input.countryCode !== 'DE' && (input.federalStateCode || input.schoolName))
      throw new BadRequestException('Clear the federal state and school for this country.');
    if (input.federalStateCode === 'BE' && !berlinSchools.includes(input.schoolName as typeof berlinSchools[number]))
      throw new BadRequestException('Select a Berlin school from the list.');
    const passwordHash = await this.hashPassword(input.password);
    try {
      return await this.store.transaction(async () => {
        const legacy = await this.store.one<{ id: string }>(
          "SELECT id FROM users WHERE id = '00000000-0000-0000-0000-000000000001' AND email = 'legacy@invalid.local' FOR UPDATE",
        );
        const id = legacy?.id ?? randomUUID();
        let schoolId: string | null = null;
        if (input.federalStateCode && input.schoolName) {
          const school = await this.store.one<{ id: string }>(
            `INSERT INTO schools (id, federal_state_code, name) VALUES ($1,$2,$3)
             ON CONFLICT (federal_state_code, name) DO UPDATE SET name = EXCLUDED.name RETURNING id`,
            randomUUID(), input.federalStateCode, input.schoolName,
          );
          schoolId = school!.id;
        }
        if (legacy) {
          await this.store.run(
            `UPDATE users SET email=$2, password_hash=$3, full_name=$4, subject=$5, country_code=$6,
              federal_state_code=$7, school_id=$8, school_name=$9 WHERE id=$1`,
            id, input.email, passwordHash, input.fullName, input.subject || null,
            input.countryCode, input.federalStateCode, schoolId, input.schoolName,
          );
        } else {
          await this.store.run(
            `INSERT INTO users (id, email, password_hash, full_name, subject, country_code, federal_state_code, school_id, school_name)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
            id, input.email, passwordHash, input.fullName, input.subject || null,
            input.countryCode, input.federalStateCode, schoolId, input.schoolName,
          );
        }
        return this.session(id, false);
      });
    } catch (error) {
      if (typeof error === 'object' && error && 'code' in error && error.code === '23505')
        throw new ConflictException('This email is already registered.');
      throw error;
    }
  }

  async login(body: unknown) {
    const input = check(loginSchema, body);
    const user = await this.store.one<{ id: string; password_hash: string; email_verified: boolean }>(
      'SELECT id, password_hash, email_verified FROM users WHERE email = $1', input.email,
    );
    const valid = await this.verifyPassword(input.password, user?.password_hash ?? await this.hashPassword('invalid-password'));
    if (!user || !valid) throw new UnauthorizedException('Invalid email or password.');
    if (!user.email_verified) throw new ForbiddenException('Email address is not verified.');
    return this.session(user.id, input.remember);
  }

  private async session(userId: string, remember: boolean) {
    const token = randomBytes(32).toString('base64url');
    const maxAge = remember ? 30 * 24 * 60 * 60 : 24 * 60 * 60;
    await this.store.run(
      'INSERT INTO user_sessions (token_hash, user_id, expires) VALUES ($1,$2,now() + $3::interval)',
      createHash('sha256').update(token).digest('hex'), userId, maxAge + ' seconds',
    );
    return { token, maxAge: remember ? maxAge : undefined, teacher: await this.teacher(userId) };
  }

  async teacher(userId: string): Promise<Teacher> {
    const row = await this.store.one<{ id: string; email: string; full_name: string; subject: string | null; country_code: string; federal_state_code: string | null; school_name: string | null }>(
      'SELECT id,email,full_name,subject,country_code,federal_state_code,school_name FROM users WHERE id = $1', userId,
    );
    if (!row) throw new UnauthorizedException();
    return { id: row.id, email: row.email, fullName: row.full_name, subject: row.subject, countryCode: row.country_code, federalStateCode: row.federal_state_code, schoolName: row.school_name };
  }

  async fromToken(token: string | undefined) {
    if (!token || token.length > 128) return null;
    const row = await this.store.one<{ user_id: string }>(
      'SELECT user_id FROM user_sessions WHERE token_hash = $1 AND expires > now()',
      createHash('sha256').update(token).digest('hex'),
    );
    return row ? this.teacher(row.user_id) : null;
  }

  async logout(token: string | undefined) {
    if (token) await this.store.run('DELETE FROM user_sessions WHERE token_hash = $1', createHash('sha256').update(token).digest('hex'));
  }
}
