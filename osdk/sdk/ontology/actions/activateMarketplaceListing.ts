import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateMarketplaceListing {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFeatured: {
      displayName: 'IsFeatured';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listedAt: {
      displayName: 'ListedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    listingPrice: {
      displayName: 'ListingPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    listingStatus: {
      displayName: 'ListingStatus';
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
    viewCount: {
      displayName: 'ViewCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Publishes an authenticated resale item as an active listing on the marketplace.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFeatured?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly listingPrice: ActionParam.PrimitiveType<'double'>;

    readonly listingStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes an authenticated resale item as an active listing on the marketplace.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateMarketplaceListing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateMarketplaceListing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes an authenticated resale item as an active listing on the marketplace.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFeatured]
 * @param {ActionParam.PrimitiveType<"timestamp">} listedAt
 * @param {ActionParam.PrimitiveType<"double">} listingPrice
 * @param {ActionParam.PrimitiveType<"string">} listingStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [viewCount]
 */
export interface activateMarketplaceListing extends ActionDefinition<activateMarketplaceListing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateMarketplaceListing';
    description: 'Publishes an authenticated resale item as an active listing on the marketplace.';
    displayName: 'Activate Marketplace Listing';
    modifiedEntities: {
      MarketplaceListing: {
        created: true;
        modified: false;
      };
    };
    parameters: activateMarketplaceListing.ParamsDefinition;
    rid: 'ri.action.activate-marketplace-listing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-marketplace-listing';

    signatures: activateMarketplaceListing.Signatures;
  };
  apiName: 'activateMarketplaceListing';
  type: 'action';
  unsanitizedApiName: 'activate-marketplace-listing';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateMarketplaceListing: activateMarketplaceListing = {
  apiName: 'activateMarketplaceListing',
  type: 'action',
  unsanitizedApiName: 'activate-marketplace-listing',
  osdkMetadata: $osdkMetadata,
};
