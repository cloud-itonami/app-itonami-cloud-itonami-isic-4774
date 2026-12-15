import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4774 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResaleItem = defineObject({
  apiName: "ResaleItem",
  displayName: "Resale Item",
  pluralDisplayName: "Resale Items",
  description: "A second-hand item submitted by a seller for intake into the resale marketplace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemTitle: str(),
    itemCategory: str(),
    conditionGrade: str(),
    askingPrice: dbl(),
    submittedAt: ts(),
    isHighValue: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthenticationVerdict = defineObject({
  apiName: "AuthenticationVerdict",
  displayName: "Authentication Verdict",
  pluralDisplayName: "Authentication Verdicts",
  description: "The authentication result for a resale item, including brand verification and counterfeit screening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictStatus: str(),
    confidenceScore: dbl(),
    brandVerified: bool(),
    counterfeitFlag: bool(),
    verdictTimestamp: ts(),
    reviewerNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketplaceListing = defineObject({
  apiName: "MarketplaceListing",
  displayName: "Marketplace Listing",
  pluralDisplayName: "Marketplace Listings",
  description: "An authenticated resale item listed on the marketplace for buyer discovery and purchase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    listingPrice: dbl(),
    listingStatus: str(),
    listedAt: ts(),
    viewCount: int(),
    isFeatured: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSaleTransaction = defineObject({
  apiName: "SaleTransaction",
  displayName: "Sale Transaction",
  pluralDisplayName: "Sale Transactions",
  description: "A confirmed sale of a listed resale item between a buyer and the marketplace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    salePrice: dbl(),
    transactionStatus: str(),
    completedAt: ts(),
    disputeEscalated: bool(),
    consignmentPayout: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStolenGoodsReport = defineObject({
  apiName: "StolenGoodsReport",
  displayName: "Stolen Goods Report",
  pluralDisplayName: "Stolen Goods Reports",
  description: "A report filed against a resale item suspected of being stolen or fenced goods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportSource: str(),
    reportStatus: str(),
    filedAt: ts(),
    isConfirmed: bool(),
    reporterIdentifier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResalePolicyCheck = defineObject({
  apiName: "ResalePolicyCheck",
  displayName: "Resale Policy Check",
  pluralDisplayName: "Resale Policy Checks",
  description: "A single policy gate evaluation within the ResaleGovernor pipeline for a resale item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    checkResult: str(),
    checkTimestamp: ts(),
    isHardGate: bool(),
    checkDetail: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasAuthenticationVerdict = defineLink({
  apiName: "hasAuthenticationVerdict",
  one: {
    object: objResaleItem,
    metadata: {
      apiName: "authenticationVerdicts",
      displayName: "authenticationVerdicts",
      pluralDisplayName: "authenticationVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthenticationVerdict,
    metadata: {
      apiName: "resaleItems",
      displayName: "resaleItems",
      pluralDisplayName: "resaleItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkListedAsMarketplaceListing = defineLink({
  apiName: "listedAsMarketplaceListing",
  one: {
    object: objAuthenticationVerdict,
    metadata: {
      apiName: "marketplaceListings",
      displayName: "marketplaceListings",
      pluralDisplayName: "marketplaceListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketplaceListing,
    metadata: {
      apiName: "authenticationVerdict",
      displayName: "authenticationVerdict",
      pluralDisplayName: "authenticationVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResultedInSaleTransaction = defineLink({
  apiName: "resultedInSaleTransaction",
  one: {
    object: objMarketplaceListing,
    metadata: {
      apiName: "saleTransactions",
      displayName: "saleTransactions",
      pluralDisplayName: "saleTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSaleTransaction,
    metadata: {
      apiName: "marketplaceListing",
      displayName: "marketplaceListing",
      pluralDisplayName: "marketplaceListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlaggedByStolenGoodsReport = defineLink({
  apiName: "flaggedByStolenGoodsReport",
  one: {
    object: objResaleItem,
    metadata: {
      apiName: "stolenGoodsReports",
      displayName: "stolenGoodsReports",
      pluralDisplayName: "stolenGoodsReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStolenGoodsReport,
    metadata: {
      apiName: "resaleItem",
      displayName: "resaleItem",
      pluralDisplayName: "resaleItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluatedByPolicyCheck = defineLink({
  apiName: "evaluatedByPolicyCheck",
  one: {
    object: objResaleItem,
    metadata: {
      apiName: "policyChecks",
      displayName: "policyChecks",
      pluralDisplayName: "policyChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResalePolicyCheck,
    metadata: {
      apiName: "resaleItem",
      displayName: "resaleItem",
      pluralDisplayName: "resaleItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitItemForIntake = defineCreateObjectAction({
  objectType: objResaleItem,
  apiName: "submit-item-for-intake",
  displayName: "Submit Item for Intake",
  description: "Creates a new ResaleItem record when a seller submits a second-hand item for marketplace intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemTitle: reqStr(),
    itemCategory: reqStr(),
    conditionGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAuthenticationVerdict = defineCreateObjectAction({
  objectType: objAuthenticationVerdict,
  apiName: "issue-authentication-verdict",
  displayName: "Issue Authentication Verdict",
  description: "Records the authentication outcome for a resale item, including brand verification and counterfeit screening results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictStatus: reqStr(),
    confidenceScore: reqDbl(),
    brandVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMarketplaceListing = defineCreateObjectAction({
  objectType: objMarketplaceListing,
  apiName: "activate-marketplace-listing",
  displayName: "Activate Marketplace Listing",
  description: "Publishes an authenticated resale item as an active listing on the marketplace.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    listingPrice: reqDbl(),
    listingStatus: reqStr(),
    listedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmSaleTransaction = defineCreateObjectAction({
  objectType: objSaleTransaction,
  apiName: "confirm-sale-transaction",
  displayName: "Confirm Sale Transaction",
  description: "Marks a sale transaction as completed and triggers consignment payout processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    salePrice: reqDbl(),
    transactionStatus: reqStr(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileStolenGoodsReport = defineCreateObjectAction({
  objectType: objStolenGoodsReport,
  apiName: "file-stolen-goods-report",
  displayName: "File Stolen Goods Report",
  description: "Files a report against a resale item suspected of being stolen or fenced goods.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportSource: reqStr(),
    reportStatus: reqStr(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunResalePolicyGate = defineCreateObjectAction({
  objectType: objResalePolicyCheck,
  apiName: "run-resale-policy-gate",
  displayName: "Run Resale Policy Gate",
  description: "Executes a single policy gate check within the ResaleGovernor pipeline for a resale item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    checkResult: reqStr(),
    checkTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
