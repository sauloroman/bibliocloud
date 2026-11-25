import { AuthorEntity } from '../../../domain/entities/author.entity';
import {
  BusinessRuleError,
  ConflictError,
  NotFoundError,
} from '../../../domain/errors/domain.error';
import { AuthorRepository } from '../../../domain/repositories/author.repository';
import type { UpdateAuthorDto } from '../../dtos/author.dto';

export class UpdateAuthorUseCase {
  constructor(private readonly authorRepository: AuthorRepository) {}

  public async execute(dto: UpdateAuthorDto): Promise<AuthorEntity> {
    const existing = await this.authorRepository.findById(dto.id);
    if (!existing) {
      throw new NotFoundError(`Author with id "${dto.id}" not found.`);
    }

    const nextFullName = dto.fullName ?? existing.fullName;
    const nextNationality = dto.nationality ?? existing.nationality;
    const nextBirthDate =
      dto.birthDate === null ? undefined : (dto.birthDate ?? existing.birthDate);
    const nextBiography =
      dto.biography === null ? undefined : (dto.biography ?? existing.biography);

    if (nextFullName.length < 2) {
      throw new BusinessRuleError('Author fullName must have at least 2 characters.');
    }

    if (nextBirthDate && nextBirthDate > new Date()) {
      throw new BusinessRuleError('Author birthDate cannot be in the future.');
    }

    const identityChanged =
      nextFullName.toLowerCase() !== existing.fullName.toLowerCase() ||
      nextNationality.toLowerCase() !== existing.nationality.toLowerCase();

    if (identityChanged) {
      const candidates = await this.authorRepository.findEntities({
        fullName: { contains: nextFullName },
      });

      const isDuplicate = candidates.some(
        (author) =>
          author.id !== existing.id &&
          author.fullName.toLowerCase() === nextFullName.toLowerCase() &&
          author.nationality.toLowerCase() === nextNationality.toLowerCase()
      );

      if (isDuplicate) {
        throw new ConflictError(
          `Author "${nextFullName}" (${nextNationality}) already exists.`
        );
      }
    }

    const updatedAuthor = AuthorEntity.create({
      id: existing.id,
      fullName: nextFullName,
      nationality: nextNationality,
      birthDate: nextBirthDate,
      biography: nextBiography,
      createdAt: existing.createdAt,
    });

    return this.authorRepository.update(updatedAuthor);
  }
}
