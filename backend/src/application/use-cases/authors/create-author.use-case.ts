import { AuthorEntity } from "../../../domain/entities/author.entity";
import { AuthorRepository } from "../../../domain/repositories/author.repository";
import { BusinessRuleError, ConflictError } from "../../../domain/errors/domain.error";

import { CreateAuthorDto } from "../../dtos/author.dto";

export class CreateAuthorUseCase {
    constructor(private readonly authorRepository: AuthorRepository) { }

    public async execute(dto: CreateAuthorDto): Promise<AuthorEntity> {

        if (dto.fullName.length < 2) {
            throw new BusinessRuleError('Author fullname must have at least 2 characters');
        }

        if (dto.birthDate && dto.birthDate > new Date()) {
            throw new BusinessRuleError('Author birthDate cannot be in the future');
        }

        const existingAuthors = await this.authorRepository.findEntities({
            fullName: { contains: dto.fullName }
        });

        const isDuplicate = existingAuthors.some(author =>
            author.fullName.toLowerCase() === dto.fullName.toLowerCase() &&
            author.nationality.toLowerCase() === dto.nationality.toLowerCase())

        if (isDuplicate) {
            throw new ConflictError(`Author "${dto.fullName}" (${dto.nationality}) already exists.`);
        }

        const author = AuthorEntity.create({
            fullName: dto.fullName,
            nationality: dto.nationality,
            birthDate: dto.birthDate,
            biography: dto.biography,
        })

        return this.authorRepository.create(author);
    }
}