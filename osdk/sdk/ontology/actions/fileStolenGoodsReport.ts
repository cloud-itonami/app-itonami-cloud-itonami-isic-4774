import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileStolenGoodsReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reporterIdentifier: {
      displayName: 'ReporterIdentifier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportSource: {
      displayName: 'ReportSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportStatus: {
      displayName: 'ReportStatus';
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
   * Files a report against a resale item suspected of being stolen or fenced goods.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reporterIdentifier?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportSource: ActionParam.PrimitiveType<'string'>;

    readonly reportStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files a report against a resale item suspected of being stolen or fenced goods.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileStolenGoodsReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileStolenGoodsReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files a report against a resale item suspected of being stolen or fenced goods.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [reporterIdentifier]
 * @param {ActionParam.PrimitiveType<"string">} reportSource
 * @param {ActionParam.PrimitiveType<"string">} reportStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileStolenGoodsReport extends ActionDefinition<fileStolenGoodsReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileStolenGoodsReport';
    description: 'Files a report against a resale item suspected of being stolen or fenced goods.';
    displayName: 'File Stolen Goods Report';
    modifiedEntities: {
      StolenGoodsReport: {
        created: true;
        modified: false;
      };
    };
    parameters: fileStolenGoodsReport.ParamsDefinition;
    rid: 'ri.action.file-stolen-goods-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-stolen-goods-report';

    signatures: fileStolenGoodsReport.Signatures;
  };
  apiName: 'fileStolenGoodsReport';
  type: 'action';
  unsanitizedApiName: 'file-stolen-goods-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileStolenGoodsReport: fileStolenGoodsReport = {
  apiName: 'fileStolenGoodsReport',
  type: 'action',
  unsanitizedApiName: 'file-stolen-goods-report',
  osdkMetadata: $osdkMetadata,
};
