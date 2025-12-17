import {
  ArgumentMetadata,
  PipeTransform,
  ValidationError,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

export class BackendValidationPipe implements PipeTransform {
  async transform<T extends object>(
    value: any,
    metadata: ArgumentMetadata,
  ): Promise<T> {
    if (!metadata.metatype) {
      return value as T;
    }

    const object = plainToInstance(metadata.metatype, value) as T;

    if (typeof object !== 'object') {
      return value as T;
    }

    const errors: ValidationError[] = await validate(object);

    // console.log('transform', object, errors);

    if (errors.length === 0) {
      return value as T;
    }

    throw new HttpException(
      { errors: this.formatErrors(errors) },
      HttpStatus.UNPROCESSABLE_ENTITY,
    );
  }

  formatErrors(errors: ValidationError[]) {
    return errors.reduce((acc, err) => {
      acc[err.property] = Object.values(err.constraints || []);
      return acc;
    }, {});
  }
}
