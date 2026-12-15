import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitItemForIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    askingPrice: {
      displayName: 'AskingPrice';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    conditionGrade: {
      displayName: 'ConditionGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHighValue: {
      displayName: 'IsHighValue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCategory: {
      displayName: 'ItemCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemTitle: {
      displayName: 'ItemTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates a new ResaleItem record when a seller submits a second-hand item for marketplace intake.
   */
  export interface Params {
    readonly askingPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly conditionGrade: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHighValue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCategory: ActionParam.PrimitiveType<'string'>;

    readonly itemTitle: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ResaleItem record when a seller submits a second-hand item for marketplace intake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitItemForIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitItemForIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ResaleItem record when a seller submits a second-hand item for marketplace intake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [askingPrice]
 * @param {ActionParam.PrimitiveType<"string">} conditionGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHighValue]
 * @param {ActionParam.PrimitiveType<"string">} itemCategory
 * @param {ActionParam.PrimitiveType<"string">} itemTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitItemForIntake extends ActionDefinition<submitItemForIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitItemForIntake';
    description: 'Creates a new ResaleItem record when a seller submits a second-hand item for marketplace intake.';
    displayName: 'Submit Item for Intake';
    modifiedEntities: {
      ResaleItem: {
        created: true;
        modified: false;
      };
    };
    parameters: submitItemForIntake.ParamsDefinition;
    rid: 'ri.action.submit-item-for-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-item-for-intake';

    signatures: submitItemForIntake.Signatures;
  };
  apiName: 'submitItemForIntake';
  type: 'action';
  unsanitizedApiName: 'submit-item-for-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitItemForIntake: submitItemForIntake = {
  apiName: 'submitItemForIntake',
  type: 'action',
  unsanitizedApiName: 'submit-item-for-intake',
  osdkMetadata: $osdkMetadata,
};
