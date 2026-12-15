import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmSaleTransaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    consignmentPayout: {
      displayName: 'ConsignmentPayout';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disputeEscalated: {
      displayName: 'DisputeEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    salePrice: {
      displayName: 'SalePrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transactionStatus: {
      displayName: 'TransactionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a sale transaction as completed and triggers consignment payout processing.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly consignmentPayout?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disputeEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly salePrice: ActionParam.PrimitiveType<'double'>;

    readonly transactionStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a sale transaction as completed and triggers consignment payout processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmSaleTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmSaleTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a sale transaction as completed and triggers consignment payout processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"double">} [consignmentPayout]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [disputeEscalated]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} salePrice
 * @param {ActionParam.PrimitiveType<"string">} transactionStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmSaleTransaction extends ActionDefinition<confirmSaleTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmSaleTransaction';
    description: 'Marks a sale transaction as completed and triggers consignment payout processing.';
    displayName: 'Confirm Sale Transaction';
    modifiedEntities: {
      SaleTransaction: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmSaleTransaction.ParamsDefinition;
    rid: 'ri.action.confirm-sale-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-sale-transaction';

    signatures: confirmSaleTransaction.Signatures;
  };
  apiName: 'confirmSaleTransaction';
  type: 'action';
  unsanitizedApiName: 'confirm-sale-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmSaleTransaction: confirmSaleTransaction = {
  apiName: 'confirmSaleTransaction',
  type: 'action',
  unsanitizedApiName: 'confirm-sale-transaction',
  osdkMetadata: $osdkMetadata,
};
