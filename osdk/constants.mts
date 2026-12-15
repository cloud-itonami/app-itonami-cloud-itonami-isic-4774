export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4774" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-477-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.secondhandresalemarketplace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4774" as const;
export const ONTOLOGY_DISPLAY_NAME = "Second-Hand Resale Marketplace Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a peer-to-peer/consignment resale marketplace covering item intake, authentication, listing, and sale confirmation with structural defenses against stolen goods and counterfeits." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/secondhand-resale-marketplace-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResaleItem": "entityId",
  "AuthenticationVerdict": "entityId",
  "MarketplaceListing": "entityId",
  "SaleTransaction": "entityId",
  "StolenGoodsReport": "entityId",
  "ResalePolicyCheck": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-item-for-intake": {
    "objectType": "ResaleItem",
    "primaryKey": "entityId"
  },
  "issue-authentication-verdict": {
    "objectType": "AuthenticationVerdict",
    "primaryKey": "entityId"
  },
  "activate-marketplace-listing": {
    "objectType": "MarketplaceListing",
    "primaryKey": "entityId"
  },
  "confirm-sale-transaction": {
    "objectType": "SaleTransaction",
    "primaryKey": "entityId"
  },
  "file-stolen-goods-report": {
    "objectType": "StolenGoodsReport",
    "primaryKey": "entityId"
  },
  "run-resale-policy-gate": {
    "objectType": "ResalePolicyCheck",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
