import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AuthenticationVerdict } from './AuthenticationVerdict.js';
import type { StolenGoodsReport } from './StolenGoodsReport.js';
import type { ResalePolicyCheck } from './ResalePolicyCheck.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ResaleItem {
  export type PropertyKeys =
    | 'askingPrice'
    | 'conditionGrade'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isHighValue'
    | 'itemCategory'
    | 'itemTitle'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authenticationVerdicts: AuthenticationVerdict.ObjectSet;
    readonly policyChecks: ResalePolicyCheck.ObjectSet;
    readonly stolenGoodsReports: StolenGoodsReport.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AskingPrice'
     */
    readonly askingPrice: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConditionGrade'
     */
    readonly conditionGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHighValue'
     */
    readonly isHighValue: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItemCategory'
     */
    readonly itemCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItemTitle'
     */
    readonly itemTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ResaleItem, ResaleItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResaleItem.Props = keyof ResaleItem.Props,
  > = $Osdk.Instance<ResaleItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResaleItem.Props = keyof ResaleItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResaleItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResaleItem';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResaleItem.ObjectSet;
    props: ResaleItem.Props;
    linksType: ResaleItem.Links;
    strictProps: ResaleItem.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ResaleItem';
    description: 'A second-hand item submitted by a seller for intake into the resale marketplace.';
    displayName: 'Resale Item';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      authenticationVerdicts: $ObjectMetadata.Link<AuthenticationVerdict, true>;
      policyChecks: $ObjectMetadata.Link<ResalePolicyCheck, true>;
      stolenGoodsReports: $ObjectMetadata.Link<StolenGoodsReport, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AskingPrice'
       */
      askingPrice: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConditionGrade'
       */
      conditionGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHighValue'
       */
      isHighValue: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItemCategory'
       */
      itemCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItemTitle'
       */
      itemTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ResaleItem';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResaleItem = {
  type: 'object',
  apiName: 'ResaleItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResaleItem',
  },
} satisfies ResaleItem & { internalDoNotUseMetadata: { rid: string } } as ResaleItem;
