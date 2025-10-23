import { DataTypes, Model, type InferAttributes, type InferCreationAttributes, type CreationOptional } from '@sequelize/core';
import { Attribute, PrimaryKey, NotNull, Default, BelongsToMany } from '@sequelize/core/decorators-legacy';
import { OrderModel } from '../../../orders/infrastructure/models/order.model.js';
import { OrderItemModel } from '../../../orders/infrastructure/models/order-item.model.js';

export class ProductModel  extends Model<InferAttributes<ProductModel>, InferCreationAttributes<ProductModel>> {
  @Attribute(DataTypes.UUID)
  @PrimaryKey
  @Default(DataTypes.UUIDV4)
  declare id: CreationOptional<string>;

  @Attribute({ type: DataTypes.STRING(64), unique: true })
  @NotNull
  declare code: string;

  @Attribute(DataTypes.STRING(255))
  @NotNull
  declare name: string;

  @Attribute(DataTypes.TEXT)
  declare description: string | null;

  @Attribute(DataTypes.DECIMAL(10, 2))
  @NotNull
  declare price: number;

  @Attribute(DataTypes.INTEGER)
  @NotNull
  @Default(0)
  declare stock: number;

  @Attribute(DataTypes.DATE)
  declare createdAt: CreationOptional<Date>;

  @Attribute(DataTypes.DATE)
  declare updatedAt: CreationOptional<Date>;

  @BelongsToMany(() => OrderModel, { through: () => OrderItemModel, foreignKey: 'productId', otherKey: 'orderId' })
  declare orders?: OrderModel[];
}

