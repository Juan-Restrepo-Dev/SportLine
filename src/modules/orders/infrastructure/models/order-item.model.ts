import { DataTypes, Model, type InferAttributes, type InferCreationAttributes, type CreationOptional } from '@sequelize/core';
import { Attribute, PrimaryKey, NotNull, Default } from '@sequelize/core/decorators-legacy';

export class OrderItemModel extends Model<InferAttributes<OrderItemModel>, InferCreationAttributes<OrderItemModel>> {
  @Attribute(DataTypes.UUID)
  @PrimaryKey
  @Default(DataTypes.UUIDV4)
  declare id: CreationOptional<string>;

  @Attribute(DataTypes.UUID)
  @NotNull
  declare orderId: string;

  @Attribute(DataTypes.UUID)
  @NotNull
  declare productId: string;

  @Attribute(DataTypes.INTEGER)
  @NotNull
  declare quantity: number;

  @Attribute(DataTypes.DECIMAL(10, 2))
  @NotNull
  declare unitPrice: number;

  @Attribute(DataTypes.DECIMAL(12, 2))
  @NotNull
  declare subtotal: number;
}

