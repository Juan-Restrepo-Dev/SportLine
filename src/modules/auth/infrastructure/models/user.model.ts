import { DataTypes, Model, type InferAttributes, type InferCreationAttributes, type CreationOptional } from '@sequelize/core';
import { Attribute, PrimaryKey, NotNull, Default } from '@sequelize/core/decorators-legacy';

export class UserModel extends Model<InferAttributes<UserModel>, InferCreationAttributes<UserModel>> {
  @Attribute(DataTypes.UUID)
  @PrimaryKey
  @Default(DataTypes.UUIDV4)
  declare id: CreationOptional<string>;

  @Attribute({ type: DataTypes.STRING(255), unique: true })
  @NotNull
  declare email: string;

  @Attribute(DataTypes.STRING(255))
  @NotNull
  declare passwordHash: string;

  @Attribute(DataTypes.STRING(20))
  @NotNull
  declare role: 'ADMIN' | 'SELLER';

  @Attribute(DataTypes.STRING(255))
  declare refreshTokenHash: string | null;

  @Attribute(DataTypes.DATE)
  declare createdAt: CreationOptional<Date>;

  @Attribute(DataTypes.DATE)
  declare updatedAt: CreationOptional<Date>;
}

