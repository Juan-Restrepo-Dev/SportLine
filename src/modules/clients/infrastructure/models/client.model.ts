import { DataTypes, Model, type InferAttributes, type InferCreationAttributes, type CreationOptional } from '@sequelize/core';
import { Attribute, PrimaryKey, NotNull, Default } from '@sequelize/core/decorators-legacy';

export class ClientModel extends Model<InferAttributes<ClientModel>, InferCreationAttributes<ClientModel>> {
  @Attribute(DataTypes.UUID)
  @PrimaryKey
  @Default(DataTypes.UUIDV4)
  declare id: CreationOptional<string>;

  @Attribute({ type: DataTypes.STRING(64), unique: true })
  @NotNull
  declare document: string;

  @Attribute(DataTypes.STRING(100))
  @NotNull
  declare firstName: string;

  @Attribute(DataTypes.STRING(100))
  @NotNull
  declare lastName: string;

  @Attribute({ type: DataTypes.STRING(255), unique: true })
  @NotNull
  declare email: string;

  @Attribute(DataTypes.STRING(50))
  declare phone: string | null;

  @Attribute(DataTypes.DATE)
  declare createdAt: CreationOptional<Date>;

  @Attribute(DataTypes.DATE)
  declare updatedAt: CreationOptional<Date>;
}

