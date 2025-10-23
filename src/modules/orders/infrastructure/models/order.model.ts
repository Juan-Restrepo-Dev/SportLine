import { DataTypes, Model, type InferAttributes, type InferCreationAttributes, type CreationOptional } from '@sequelize/core';
import { Attribute, PrimaryKey, NotNull, Default, BelongsTo, BelongsToMany } from '@sequelize/core/decorators-legacy';
import { ClientModel } from '../../../clients/infrastructure/models/client.model.js';
import { ProductModel } from '../../../products/infrastructure/models/product.model.js';
import { OrderItemModel } from './order-item.model.js';

export class OrderModel extends Model<InferAttributes<OrderModel>, InferCreationAttributes<OrderModel>> {
  @Attribute(DataTypes.UUID)
  @PrimaryKey
  @Default(DataTypes.UUIDV4)
  declare id: CreationOptional<string>;

  @Attribute(DataTypes.UUID)
  @NotNull
  declare clientId: string;

  @Attribute(DataTypes.DECIMAL(12, 2))
  @NotNull
  @Default(0)
  declare total: number;

  @Attribute(DataTypes.STRING(20))
  @NotNull
  @Default('CREATED')
  declare status: 'CREATED' | 'PAID' | 'CANCELLED';

  @Attribute(DataTypes.JSON)
  declare encryptedPayload: object | null;

  @Attribute(DataTypes.TEXT)
  declare encryptedKey: string | null;

  @Attribute(DataTypes.STRING(32))
  declare iv: string | null;

  @Attribute(DataTypes.DATE)
  declare createdAt: CreationOptional<Date>;

  @Attribute(DataTypes.DATE)
  declare updatedAt: CreationOptional<Date>;

  @BelongsTo(() => ClientModel, { foreignKey: 'clientId' })
  declare client?: ClientModel;

  @BelongsToMany(() => ProductModel, { through: () => OrderItemModel, foreignKey: 'orderId', otherKey: 'productId' })
  declare products?: ProductModel[];
}

