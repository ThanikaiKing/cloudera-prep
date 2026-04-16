export type TopicCategory = "Cloudera" | "Java" | "DS" | "LeetCode";

export interface CodeBlock {
  title: string;
  language: string;
  code: string;
}

export interface Topic {
  slug: string;
  title: string;
  category: TopicCategory;
  icon: string;
  keyConcepts: string[];
  notes: string;
  codeBlocks: CodeBlock[];
  interviewTips: string[];
}

export const topics: Topic[] = [
  // ─── CLOUDERA ───────────────────────────────────────────
  {
    slug: "cloudera-products",
    title: "Cloudera & Its Products",
    category: "Cloudera",
    icon: "☁️",
    keyConcepts: [
      "CDP = CDH + HDP merged into Cloudera Runtime (2019)",
      "CDP Public Cloud (AWS/Azure/GCP) vs Private Cloud (on-prem)",
      "CDE (Spark + Airflow), CDW (Hive/Impala), CML/Cloudera AI, CDF (NiFi)",
      "COD — HBase + Phoenix operational database",
      "Cloudera Manager — on-prem admin console",
      "SDX — shared security & governance layer",
      "DataHub — ephemeral purpose-built workload clusters",
    ],
    notes: `**Cloudera** is an enterprise data cloud company. Following the 2018 Cloudera-Hortonworks merger, their platform **CDP (Cloudera Data Platform)** merges CDH and HDP into a single Cloudera Runtime distribution.

### CDH vs HDP vs CDP

| Platform | Description |
|----------|-------------|
| **CDH** | Cloudera Distribution for Hadoop — legacy on-prem Hadoop distro (bundled HDFS, YARN, Hive, Spark, Impala, HBase). Succeeded by CDP. |
| **HDP** | Hortonworks Data Platform — Hortonworks' on-prem Hadoop distro. Also succeeded by CDP post-merger. |
| **CDP** | Unified platform merging CDH + HDP. Introduces SDX, Kubernetes workloads, true compute/storage separation, and hybrid/multi-cloud. |

### CDP Public Cloud vs Private Cloud

| Feature | CDP Public Cloud | CDP Private Cloud |
|---------|-----------------|-------------------|
| Deployment | AWS, Azure, GCP | On-premises data centers |
| Compute/Storage | Decoupled; cloud object storage (S3, ADLS, GCS) | HDFS + object storage |
| Managed by | Cloudera control plane | Customer + Cloudera Manager |
| Elasticity | Full auto-scaling, ephemeral clusters | More manual |
| Kubernetes | Yes (for CDE, CML, CDW) | Yes (Private Cloud Experiences) |
| SDX | Fully integrated | Fully integrated |

### CDP Public Cloud Data Services

**Cloudera Management Console** — Single pane of glass for all environments. Create, monitor, provision, and destroy services from one UI.

**Cloudera DataHub** — Launch custom workload clusters powered by Cloudera Runtime. Pre-built templates for common workloads (Data Mart, Streaming, etc.). Clusters are created on-demand and terminated when done — fully elastic.

**Cloudera Data Engineering (CDE)** — Managed Spark service on Kubernetes. Includes Apache Airflow for orchestration, advanced pipeline monitoring, ETL management, and visual troubleshooting. The enterprise Spark-as-a-service.

**Cloudera DataFlow (CDF)** — Cloud-native data ingestion powered by Apache NiFi. Flow-based, low-code development for connecting any data source, transforming it, and delivering to any destination. Excellent for streaming ingestion pipelines.

**Cloudera Data Warehouse (CDW)** — Self-service data warehouse architecture:
- **Control Plane** — CRUD application managing all CDW operations
- **Database Catalogs** — Logical metadata collection backed by Hive Metastore (HMS). Shared across CDE, CDW, and DataHub templates.
- **Virtual Warehouses** — Kubernetes-based compute (Hive LLAP or Impala). Decoupled from Database Catalogs. Multiple VWs of different sizes can query the same catalog simultaneously. Auto-scaling. JDBC/ODBC compliant.
- Includes Cloudera Data Visualization for BI dashboards.

**Cloudera AI / CML (Cloudera Machine Learning)** — Self-service ML workbench for data scientists: develop, train, test, and deploy models. Formerly Cloudera Data Science Workbench (CDSW).

**Cloudera Operational Database (COD)** — Scale-out autonomous operational database powered by Apache HBase + Apache Phoenix. Low-latency, high-throughput for OLTP-style big data workloads. Available on AWS, Azure, GCP.

### SDX Services (Security & Governance)
- **Data Lake** — Secure, governed data lakes with Ranger + Atlas integrated
- **Cloudera Data Catalog** — Discover, tag, and govern data assets (powered by Atlas)
- **Replication Manager** — Copy, migrate, snapshot, restore data for DR/backup
- **Cloudera Observability** — Analyze and optimize workloads; troubleshoot performance/cost

### Cloud Availability

| Service | AWS | Azure | GCP |
|---------|-----|-------|-----|
| CDE | GA | GA | Not available |
| CDF | GA | GA | Functions only |
| DataHub | GA | GA | GA |
| CDW | GA | GA | Not available |
| Cloudera AI | GA | GA | Not available |
| COD | GA | GA | GA |
| Data Catalog | GA | GA | GA |

### Security Components in CDP
- **Kerberos** — authentication for all cluster services (KDC, principals, keytabs)
- **Apache Ranger** — authorization (resource-based and tag-based policies, row filtering, column masking)
- **Apache Knox** — REST API gateway / auth endpoint for external access (LDAP/SAML)
- **Auto-TLS** — automated TLS certificate management via Cloudera Manager
- **Apache Atlas** — metadata governance, classification, lineage`,
    codeBlocks: [],
    interviewTips: [
      "CDP = CDH + HDP merged after 2018 Cloudera-Hortonworks acquisition — know this history",
      "CDW Virtual Warehouses are Kubernetes-based and decoupled from Database Catalogs (multiple VWs, one catalog)",
      "CDE = managed Spark + Airflow; CDF = managed NiFi; CML = ML workbench; COD = HBase + Phoenix",
      "SDX is the cross-cutting security/governance layer — Ranger + Atlas + Audit — not bolted on but built-in",
      "Know the 4 SDX services: Data Lake, Data Catalog, Replication Manager, Observability",
      "In interviews: mention that Hive vs Impala — Hive for batch ETL, Impala for interactive low-latency queries",
    ],
  },
  {
    slug: "cloudera-sdx",
    title: "Cloudera SDX",
    category: "Cloudera",
    icon: "🔒",
    keyConcepts: [
      "Shared Data Experience — security & governance built-in, not bolted on",
      "Apache Ranger — resource-based & tag-based authorization",
      "Apache Atlas — metadata, lineage, classifications",
      "rangertagsync — syncs Atlas classifications → Ranger tag policies",
      "Column masking: Redact, Hash, Nullify, Partial, Custom",
      "Row-level filtering via WHERE clause expressions",
      "4 SDX services: Data Lake, Data Catalog, Replication Manager, Observability",
    ],
    notes: `**SDX (Shared Data Experience)** is Cloudera's integrated security and governance layer — it is a platform feature, not a separate add-on. It provides **persistent, consistent context** across all analytics on any infrastructure.

### SDX Architecture

\**\**\`
┌──────────────────────────────────────────────┐
│  Compute: CDE(Spark), CDW(Hive/Impala),      │
│  DataHub, CDF(NiFi), CML                     │
├──────────────────────────────────────────────┤
│              SDX Layer                        │
│  ┌──────────────┐  ┌───────────────────────┐ │
│  │ Apache Ranger │  │    Apache Atlas       │ │
│  │ (AuthZ/Policies│  │  (Metadata/Lineage)  │ │
│  │  + Audit)     │  │  + Business Glossary  │ │
│  └──────────────┘  └───────────────────────┘ │
│       ▲ rangertagsync syncs tags ──────────►  │
├──────────────────────────────────────────────┤
│  Storage: HDFS, S3, ADLS, GCS               │
└──────────────────────────────────────────────┘
\**\**\`

### The 4 SDX Services

1. **Data Lake** — Creates safe, governed data lakes. Integrates Ranger + Atlas + HMS. Policies persist even when compute clusters are destroyed and recreated.

2. **Cloudera Data Catalog** — Search, organize, secure, and govern data. Built on Atlas. Used by data stewards to: browse/search/tag data assets, create authorization policies, audit data access, view lineage.

3. **Replication Manager** — Copy, migrate, snapshot, and restore data between environments (on-prem to cloud, cloud to cloud). Supports DR and migration.

4. **Cloudera Observability** — Analyze and optimize workloads. Troubleshoot performance, identify bottlenecks, understand cost drivers.

### Apache Ranger — Authorization Engine

Ranger provides **fine-grained, centralized authorization** covering: Hive, HDFS, HBase, Kafka, NiFi, Solr, Spark, Atlas, Knox.

**Two policy types:**

**1. Resource-based policies** — Named resources (database, table, column):
- Allow/Deny conditions: who has access to what with which permissions
- Row-level filtering: restrict rows via a WHERE clause expression
- Column masking: show partial/redacted/hashed values

**2. Tag-based policies** — Classification-driven (Atlas tags):
- Any column tagged **PII** in Atlas → Ranger automatically masks it for non-privileged users
- No need to update Ranger policies when new tables inherit the tag via lineage propagation
- The bridge: **rangertagsync** service polls Atlas and syncs classifications → Ranger

**Column Masking Types in Ranger:**

| Mask Type | Result |
|-----------|--------|
| Redact | Alphabetic chars become x, numeric become n |
| Partial mask: show last 4 | Shows only last 4 characters |
| Partial mask: show first 4 | Shows only first 4 characters |
| Hash (SHA-256) | Deterministic anonymization |
| Nullify | Replace with NULL |
| Date: show year only | 1990-01-01 becomes 1990 |
| Custom | UDF-based masking |

### Atlas–Ranger Integration

The key service: **rangertagsync** reads Atlas classifications via REST API → syncs to Ranger as tags → Ranger tag-based policies enforce masking/access controls automatically.

**Default Ranger roles in Atlas:**
- **admin** — full Atlas access
- **rangertagsync** — reads classifications for tag policy enforcement
- **rangerlookup** — reads classifications to validate policies at query time
- **public** — read-only metadata access for all logged-in users

### SDX Core Principles

1. **Secure by design** — security baked in, not added later
2. **Define once, enforce everywhere** — one Ranger policy applies to Hive, Spark, Impala simultaneously
3. **Persistent** — metadata and policies survive ephemeral compute cluster lifecycles
4. **Portable** — same governance model on-prem and across AWS, Azure, GCP
5. **Multi-tenant** — RBAC + ABAC for different teams accessing the same data

### End-to-End Flow: Query with SDX

1. Analyst runs Hive query on CDW Virtual Warehouse
2. Hive plugin calls Ranger → checks resource-based + tag-based policies
3. If column is tagged \**PII\** → Ranger applies column masking (e.g., Hash)
4. If row filter policy exists → WHERE clause applied automatically
5. Query executes → Hive hook publishes lineage to Atlas via Kafka
6. Audit event written for compliance (who accessed what, when)
7. Atlas updates lineage graph with new \**hive_process\** entity`,
    codeBlocks: [],
    interviewTips: [
      "SDX is NOT a product — it is the security/governance platform built into CDP",
      "rangertagsync is the bridge: Atlas classifications → Ranger tag-based policies (automatic enforcement without policy rewrites)",
      "Know all 7 column masking types in Ranger — Redact, Partial (last4/first4), Hash, Nullify, Year, Custom",
      "Tag-based policies are more powerful than resource-based: new tables that inherit tags via Atlas lineage automatically get policies",
      "SDX Data Lake persists Ranger policies and Atlas metadata even when DataHub/CDW clusters are deleted",
      "Know Cloudera Navigator (old CDH) vs Atlas+SDX (CDP): Atlas adds custom type system, column-level lineage, Spark lineage, glossary, REST API",
    ],
  },
  {
    slug: "apache-atlas",
    title: "Apache Atlas",
    category: "Cloudera",
    icon: "🗺️",
    keyConcepts: [
      "Type System: Entity, Struct, Classification, Relationship metatypes",
      "DataSet + Process = lineage building blocks",
      "qualifiedName — unique dedup key for all entities",
      "Hooks publish to Kafka ATLAS_HOOK topic",
      "JanusGraph (graph engine) + HBase (storage) + Solr (search)",
      "ATLAS_HOOK (hooks → Atlas) and ATLAS_ENTITIES (Atlas → consumers)",
      "REST API v2 — /v2/entity, /v2/lineage, /v2/search",
    ],
    notes: `**Apache Atlas** (current version 2.4.0) is the open-source metadata management and governance framework at the heart of Cloudera's SDX.

### Architecture Components

\**\**\`
┌────────────────────────────────────────────────────┐
│              APPLICATIONS                          │
│   Atlas Admin UI  │  Apache Ranger (TagSync)       │
├────────────────────────────────────────────────────┤
│              INTEGRATION LAYER                     │
│       REST API v2           │    Kafka Messaging    │
├────────────────────────────────────────────────────┤
│              ATLAS CORE SERVER                     │
│   Type System  │  Graph Engine  │  Ingest/Export   │
│                   (JanusGraph)                     │
├────────────────────────────────────────────────────┤
│              METADATA SOURCES (Hooks)              │
│   Hive  │  Spark  │  HBase  │  Sqoop  │  Storm     │
├────────────────────────────────────────────────────┤
│              STORAGE & INDEXING                    │
│       HBase (graph data)   │   Solr (search index) │
└────────────────────────────────────────────────────┘
\**\**\`

| Component | Role |
|-----------|------|
| **Type System** | Defines metadata models (types) and instances (entities) |
| **JanusGraph** | Graph database engine — persists metadata as a property graph |
| **HBase** | Physical storage for JanusGraph (vertex and edge data) |
| **Solr** | Full-text and attribute-based search index |
| **Kafka** | Pub/sub for metadata events (ATLAS_HOOK and ATLAS_ENTITIES topics) |
| **REST API v2** | CRUD for entities, types, lineage, search, glossary |

### Type System — The Metadata Model

**Metatypes** (the type-of-a-type):

| Metatype | Description |
|----------|-------------|
| **Primitive** | boolean, byte, int, long, float, double, string, date |
| **Enum** | e.g., **hive_principal_type**: USER, ROLE, GROUP |
| **Collection** | **array<T>**, **map<K,V>** |
| **Entity** | First-class object with GUID identity |
| **Struct** | Embedded value with NO independent GUID |
| **Classification** | Tag attached to entities; propagates through lineage |
| **Relationship** | First-class typed connection between two entity types |

**System Base Type Hierarchy:**
\**\**\`
Referenceable  (qualifiedName — globally unique dedup key)
  └─ Asset  (adds name, description, owner)
       ├─ Infrastructure  (clusters, hosts)
       ├─ DataSet  (hive_table, hbase_table, hdfs_path, kafka_topic...)
       │     ← participates in lineage as source/target
       └─ Process  (hive_process, spark_process...)
             ├─ inputs: array<DataSet>
             └─ outputs: array<DataSet>  ← this IS the lineage graph
\**\**\`

**Key insight**: **Process** is how lineage is modeled. A **hive_process** with **inputs=[table_A]** and **outputs=[table_B]** creates a lineage edge. The lineage graph is a **directed bipartite graph** of alternating DataSet and Process nodes.

**qualifiedName convention** (used for deduplication — Atlas upserts on this):
\**\**\`
hive_db:     <dbName>@<clusterName>
hive_table:  <dbName>.<tableName>@<clusterName>
hive_column: <dbName>.<tableName>.<columnName>@<clusterName>
\**\**\`
Always lowercase for Hive entities.

**Entity vs Struct:**
- **Entity** has a GUID and can be referenced from other entities
- **Struct** is embedded inside an entity — no independent GUID
- Example: **hive_serde** is a Struct inside **hive_storagedesc**

**isComposite attribute constraint:**
- Marks child entity lifecycle as bound to parent
- **hive_column** is composite within **hive_table** — delete table → columns auto-deleted
- Enforced by the **ownedRef** constraint in attribute definitions

### Hooks and Kafka Notification Flow

\**\**\`
Data Source (Hive/Spark/etc.)
      │ post-execution hook intercepts
      ▼
AtlasHook (in-process, async queue)
      │
      ▼ publishes JSON messages
Kafka: ATLAS_HOOK  ─────────────────────────────────────┐
                                               Atlas Server reads
                                               NotificationHookConsumer
                                                        │
                                           Resolves GUIDs, creates/updates entities
                                                        │
                                           Publishes events to:
                                           Kafka: ATLAS_ENTITIES  ──► Ranger, Audit, custom consumers
\**\**\`

**Kafka Topics:**
- **ATLAS_HOOK** — hooks publish metadata events TO Atlas
- **ATLAS_ENTITIES** — Atlas broadcasts change events FROM Atlas to consumers
- **ATLAS_SPARK_HOOK** — dedicated topic for Spark Atlas Connector

**Hive Hook** (**org.apache.atlas.hive.hook.HiveHook**):
- Registered in **hive-site.xml** as **hive.exec.post.hooks**
- Captures: CREATE DATABASE, CREATE TABLE/VIEW, CREATE TABLE AS SELECT (CTAS), LOAD, IMPORT, EXPORT, INSERT, ALTER TABLE/VIEW
- Creates entities: **hive_db**, **hive_table**, **hive_column**, **hive_storagedesc**, **hive_process**, **hive_column_lineage**
- Recommended: **atlas.hook.hive.synchronous=false** (async — don't block query completion)
- Queue size: **atlas.hook.hive.queueSize=10000**

**Column-Level Lineage** — **hive_column_lineage** entities extend **Process**:
- **inputs** = source **hive_column** entities
- **outputs** = target **hive_column** entities
- **dependencyType**: SIMPLE (direct copy), EXPRESSION (SQL transform), SCRIPT (UDF)

**Spark Atlas Connector (SAC)** uses two Kafka topics simultaneously:
- **ATLAS_HOOK** — HMS hook sends table entities (hive_db, hive_table, hive_column)
- **ATLAS_SPARK_HOOK** — SAC sends **spark_process** entity with inputs/outputs

**Bulk import** for existing Hive metadata:
\**\**\`
<atlas>/hook-bin/import-hive.sh
<atlas>/hook-bin/import-hive.sh -d mydb -t mytable
\**\**\`

### REST API Key Endpoints

\**\**\`
# Entity operations
POST /v2/entity                                   # create/update entity
GET  /v2/entity/guid/{guid}                       # get by GUID
GET  /v2/entity/uniqueAttribute/type/{type}?attr:qualifiedName=default.customers@primary
DELETE /v2/entity/guid/{guid}
GET  /v2/entity/{guid}/audit                      # audit history

# Classification operations
POST /v2/entity/guid/{guid}/classifications       # add classification
PUT  /v2/entity/guid/{guid}/classifications       # update classification
DELETE /v2/entity/guid/{guid}/classification/{name}
POST /v2/entity/bulk/classification               # add to multiple entities

# Type operations
GET  /v2/types/typedefs                           # all types
POST /v2/types/typedefs                           # create types
GET  /v2/types/entitydef/name/{typeName}

# Search operations
GET  /v2/search/basic?typeName=hive_table&classification=PII&limit=25
GET  /v2/search/dsl?query=hive_table+where+name%3D"customers"
GET  /v2/search/fulltext?query=customers

# Lineage operations
GET  /v2/lineage/{guid}?direction=BOTH&depth=3
\**\**\`

**Lineage response contains:**
- **guidEntityMap** — map of GUID → entity display info
- **relations** — list of {fromEntityId, toEntityId, relationshipId}
- **lineageDirection** — INPUT (upstream), OUTPUT (downstream), BOTH

### Business Glossary

Structure: Glossary → Categories → Terms → linked to entities

Term relationships: **synonyms**, **antonyms**, **seeAlso**, **isA**, **classifies**, **preferredTerms**

**Powerful integration**: When a glossary term has an associated classification, that classification is automatically applied to all entities assigned the term — bulk-tagging without individual entity updates.

\**\**\`
Glossary "Banking"
  ├─ Category: "Customer"
  │     └─ Term: "Customer ID"  ──linked to──►  customers.cust_id (hive_column)
  └─ Category: "Finance"
        └─ Term: "Net Revenue"  ──linked to──►  orders.net_amt (hive_column)
\**\**\``,
    codeBlocks: [
      {
        title: "Create a classification via REST API",
        language: "bash",
        code: `# Create a PII classification type
curl -X POST "https://atlas-host:21000/api/atlas/v2/types/typedefs" \\
  -H "Content-Type: application/json" \\
  -u admin:admin \\
  -d '{
    "classificationDefs": [{
      "name": "PII",
      "description": "Personally Identifiable Information",
      "attributeDefs": [
        {"name": "source", "typeName": "string"},
        {"name": "region", "typeName": "string"}
      ]
    }]
  }'

# Apply PII classification to a Hive column entity
curl -X POST "https://atlas-host:21000/api/atlas/v2/entity/guid/COLUMN-GUID/classifications" \\
  -H "Content-Type: application/json" \\
  -u admin:admin \\
  -d '[{
    "typeName": "PII",
    "propagate": true,
    "attributes": {"region": "EU"}
  }]'

# Search for all PII-tagged tables
curl -G "https://atlas-host:21000/api/atlas/v2/search/basic" \\
  --data-urlencode "typeName=hive_table" \\
  --data-urlencode "classification=PII" \\
  --data-urlencode "limit=25" \\
  -u admin:admin

# Get lineage (both directions, depth 3)
curl "https://atlas-host:21000/api/atlas/v2/lineage/GUID?direction=BOTH&depth=3" \\
  -u admin:admin`,
      },
    ],
    interviewTips: [
      "Process type with inputs/outputs arrays IS the lineage model — draw this in interviews",
      "qualifiedName is the dedup key: <db>.<table>@<cluster>. Hooks use it to upsert, not duplicate.",
      "Entity vs Struct: Entity has GUID (standalone), Struct is embedded (no GUID)",
      "Hive hook is async (synchronous=false) so Hive queries don't slow down waiting for Atlas",
      "ATLAS_HOOK = hooks → Atlas; ATLAS_ENTITIES = Atlas → consumers (Ranger/audit). Know both.",
      "isComposite + ownedRef: deleting a table cascades to its columns",
      "JanusGraph uses HBase for graph storage and Solr for search — separate concerns",
    ],
  },
  {
    slug: "data-lineage-cataloguing",
    title: "Data Lineage & Cataloguing",
    category: "Cloudera",
    icon: "📊",
    keyConcepts: [
      "Table-level vs column-level lineage (hive_process vs hive_column_lineage)",
      "Classification propagation through lineage graph",
      "3 governance roles: Data Steward, Data Curator, Data Consumer",
      "Impact analysis (downstream) vs root cause analysis (upstream)",
      "Cloudera Data Catalog built on Apache Atlas",
      "Business glossary bridges technical metadata to business vocabulary",
      "GDPR, PII, SOX compliance use cases",
    ],
    notes: `### Data Lineage — Deep Dive

**Data lineage** tracks the origin, movement, and transformation of data through a system. In Atlas, lineage is modeled as a **directed bipartite graph** alternating between **DataSet** and **Process** nodes.

**Table-Level Lineage** (via **hive_process** entities):
\**\**\`
hdfs_path (raw S3)
    └──► hive_process (Spark ingest job)
              └──► hive_table (raw_orders)
                        └──► hive_process (Hive CTAS clean)
                                  └──► hive_table (cleaned_orders)
                                            └──► hive_process (aggregation)
                                                      └──► hive_table (order_summary)
\**\**\`

**Column-Level Lineage** (via **hive_column_lineage** entities):
\**\**\`
raw_orders.amount    ──SIMPLE──►    cleaned_orders.amount_usd
raw_orders.amount    ──EXPRESSION──► order_summary.total_revenue
   (expression: "SUM(amount_usd) GROUP BY customer_id")
\**\**\`

**Column dependency types:**
- **SIMPLE** — output column has same value as input (no transformation)
- **EXPRESSION** — output is produced by a SQL expression
- **SCRIPT** — output transformed by a user script / UDF

### Classification Propagation Through Lineage

When you tag a source entity with a classification (e.g., **PII**), Atlas automatically propagates it to all downstream entities in the lineage graph.

**Example:**
\**\**\`
HDFS file (tagged PII)
    └──► employees table     ← inherits PII automatically
              └──► us_employees view  ← inherits PII automatically
                        └──► uk_employees view  ← inherits PII automatically
\**\**\`

**Propagation controls:**
1. **Per-classification flag**: **propagate: true/false** on each classification association
2. **Per-lineage-edge flag**: disable propagation through a specific edge
3. **Blocked classifications on an edge**: useful when a derived view MASKS a PII column — block PII from propagating to that edge

**Deletion cascade:**
- If entity is deleted mid-lineage with no alternate path → classification removed from all downstream entities
- If alternate path exists → classification retained via alternate route

**Notifications**: Every propagation change emits events to **ATLAS_ENTITIES** Kafka topic for each affected entity.

### Data Cataloguing

**Cloudera Data Catalog** (the product, built on Atlas) provides:

1. **Discovery** — Search data assets by type, classification, attribute, business glossary term, or free-text using Atlas DSL (SQL-like query language)
2. **Metadata enrichment** — Auto-classifies data via hooks; data stewards add business descriptions
3. **Access governance** — Create authorization policies by file, table, column, row
4. **Audit trails** — Track what data a user accessed and when
5. **Lineage visualization** — Interactive UI showing the complete data journey

**Three governance roles:**

| Role | Responsibility |
|------|----------------|
| **Data Steward** | Defines governance rules, creates classifications, owns glossary, creates Ranger policies |
| **Data Curator** | Assigns classifications and glossary terms to specific datasets |
| **Data Consumer** | Searches for, discovers, and consumes governed datasets |

### Business Glossary — Bridging Business to Technical

\**\**\`
Glossary: "Banking"
  Category: "Customer"
    Term: "Customer ID"
      ├─ assigned to: customers.cust_id (hive_column)
      ├─ synonyms: "client_id", "user_id"
      └─ classification: PII  ← auto-applies PII to customers.cust_id
  Category: "Finance"
    Term: "Net Revenue"
      └─ assigned to: orders.net_amt (hive_column)
\**\**\`

When a term with a classification is assigned to an entity, the classification auto-applies — bulk-tagging without manually editing each entity.

### Use Cases

**GDPR / PII Compliance:**
1. Tag **customers.ssn** with **PII** classification
2. Propagates to **customer_summary.ssn**, **eu_customers.ssn** automatically
3. Ranger masking policies apply to all **PII** tagged columns
4. Audit trail shows who accessed PII data — audit ready

**Impact Analysis (downstream lineage):**
- "If I drop **raw_orders** table, what breaks?"
- Query: **GET /v2/lineage/{raw_orders_guid}?direction=OUTPUT&depth=10**
- Finds: cleaned_orders, order_summary, revenue_dashboard — prevent breaking downstream

**Root Cause Analysis (upstream lineage):**
- "Why does the revenue dashboard show wrong numbers?"
- Query: **GET /v2/lineage/{revenue_dashboard_guid}?direction=INPUT&depth=10**
- Trace back to source HDFS file, find which ETL job introduced the error

**Multi-Tenancy Data Masking:**
- Tag **SENSITIVE** columns in Atlas
- Ranger policies: data engineers see real values; analysts see masked values
- No schema changes — entirely policy-driven

**ETL Pipeline Auditing:**
- Each Spark job → **spark_process** entity in Atlas
- Full provenance: raw S3 file → Spark ingest → Hive table → BI view
- Each step includes job user, start/end time, query text, cluster name`,
    codeBlocks: [],
    interviewTips: [
      "Column-level lineage is captured as hive_column_lineage entities (subtype of Process) — know the 3 dependency types: SIMPLE, EXPRESSION, SCRIPT",
      "Propagation is automatic downstream but controllable per-edge and per-classification",
      "Impact analysis = OUTPUT direction lineage; Root cause = INPUT direction lineage",
      "Business glossary term + classification = bulk-tagging all linked technical entities",
      "For GDPR: tag once in Atlas → Ranger enforces masking everywhere automatically across Hive, Spark, Impala",
      "3 roles cold: Data Steward (defines rules), Data Curator (assigns tags), Data Consumer (uses data)",
    ],
  },
  {
    slug: "spark-mapreduce",
    title: "Spark vs MapReduce",
    category: "Cloudera",
    icon: "⚡",
    keyConcepts: [
      "MapReduce: Map → Shuffle/Sort → Reduce (disk-based, slow for iterative jobs)",
      "Spark: in-memory DAG engine, 10–100x faster",
      "RDD (fault-tolerant via lineage) vs DataFrame (Catalyst-optimized) vs Dataset (type-safe)",
      "Transformations (lazy) vs Actions (trigger execution)",
      "Hive vs Impala: batch ETL vs low-latency interactive",
      "CDE = managed Spark + Airflow on Kubernetes",
      "Spark Atlas Connector captures Spark lineage into Atlas",
    ],
    notes: `### MapReduce

**MapReduce** is a batch processing model for distributed data built into Hadoop.

**Three phases:**
1. **Map Phase** — Each mapper reads an input split, applies a user function, emits (key, value) pairs
2. **Shuffle & Sort** — Framework groups all values by key across mappers, sorts them, delivers to reducers
3. **Reduce Phase** — Each reducer receives all values for a key, applies aggregation/summary logic, writes output to HDFS

**Limitations:**
- Writes intermediate results to **HDFS disk** between every Map and Reduce stage → very slow for multi-stage pipelines
- Only two phases per job → complex workflows need job chaining (Oozie)
- No iterative processing → terrible for ML algorithms (each iteration = full MR job)
- High latency (minutes per job) → unsuitable for interactive queries

### Apache Spark

**Spark** is an in-memory distributed computing engine that **replaces MapReduce** for most workloads.

**Core Abstractions:**

| Abstraction | Description | When to Use |
|-------------|-------------|-------------|
| **RDD** | Immutable, partitioned collection. Low-level. Fault-tolerant via lineage recomputation. | Fine-grained control, unstructured data |
| **DataFrame** | Distributed table with named columns. Optimized by Catalyst. | ETL, SQL-like operations, structured data |
| **Dataset** | Type-safe DataFrame (Java/Scala only). Combines RDD safety + DataFrame optimization. | When you need compile-time type checking |

**Transformations (lazy — build the DAG):**
\**filter\**, \**map\**, \**flatMap\**, \**groupBy\**, \**join\**, \**select\**, \**withColumn\**, \**union\**

**Actions (trigger execution):**
\**count()\**, \**collect()\**, \**show()\**, \**save()\**, \**write.parquet()\**, \**foreach()\**

**Why Spark is Faster:**
1. **In-memory caching** — intermediate results stay in RAM (configurable with **.cache()** or **.persist()**)
2. **DAG execution** — entire job compiled into a DAG and optimized holistically
3. **Pipelining** — multiple transformations fused into a single task (no disk write between filter + map)
4. **Catalyst optimizer** — logical plan → physical plan optimization for DataFrames (predicate pushdown, column pruning)
5. **Tungsten engine** — binary memory management, code generation for CPU efficiency

### Spark vs MapReduce Comparison

| Feature | MapReduce | Apache Spark |
|---------|-----------|-------------|
| Speed | Disk-based → slow | In-memory → 10–100x faster |
| API | Verbose Java API | Python, Scala, Java, R, SQL |
| Processing modes | Batch only | Batch + Streaming + ML + Graph |
| Fault tolerance | HDFS replication | RDD lineage recomputation |
| Iterative jobs | Terrible (disk I/O every step) | Excellent (cache in memory) |
| Multi-stage jobs | Requires Oozie chaining | Single DAG handles complex pipelines |
| Run on | YARN (Hadoop) | YARN, Kubernetes, Standalone, Mesos |

### Hive vs Impala (Cloudera-specific)

Cloudera interviews often ask this — both query HDFS/Hive Metastore:

| Feature | Hive | Impala |
|---------|------|--------|
| Engine | MapReduce / Tez | MPP (Massively Parallel Processing) in memory |
| Latency | High (minutes) | Low (seconds) |
| Best for | Batch ETL, large data processing | Interactive/ad-hoc queries, BI dashboards |
| Fault tolerance | High | Lower (query fails on node failure) |
| Memory | Low requirements | Requires more RAM |
| SQL dialect | HiveQL | Impala SQL (closer to standard SQL) |

**Rule of thumb**: Use Hive for large batch ETL; use Impala when response time matters (dashboards, data exploration).

### Spark in Cloudera CDP

**CDE (Cloudera Data Engineering)** — Managed Spark + Airflow on Kubernetes. CDP's recommended way to run Spark in production:
- Automatic cluster management (no manual Spark configuration)
- Apache Airflow for job orchestration and scheduling
- Pipeline monitoring, visual DAG debugger
- Integration with SDX (Ranger policies, Atlas lineage)

**Spark Atlas Connector (SAC)** — Automatically captures Spark job lineage into Atlas:
- Publishes to **ATLAS_SPARK_HOOK** Kafka topic
- Creates **spark_process** entities with input/output DataSet references
- Hive Metastore hook publishes table entities to **ATLAS_HOOK** separately
- Atlas correlates both topics regardless of arrival order

### Spark Execution Model

\**\**\`
Application
  └─ SparkContext / SparkSession
       └─ Job (triggered by action)
             └─ Stage (separated by wide transformations — shuffle)
                   └─ Task (one per partition)
                         └─ Executor (runs tasks on worker nodes)
\**\**\`

**Wide vs Narrow transformations:**
- **Narrow**: **filter**, **map** — data stays in same partition, pipelined
- **Wide**: **groupBy**, **join**, **distinct** — requires shuffle across partitions, creates a stage boundary`,
    codeBlocks: [
      {
        title: "MapReduce WordCount (Java)",
        language: "java",
        code: `public class WordCount {
    public static class TokenizerMapper
            extends Mapper<LongWritable, Text, Text, IntWritable> {
        private final static IntWritable one = new IntWritable(1);
        private Text word = new Text();

        public void map(LongWritable key, Text value, Context context)
                throws IOException, InterruptedException {
            StringTokenizer itr = new StringTokenizer(value.toString());
            while (itr.hasMoreTokens()) {
                word.set(itr.nextToken());
                context.write(word, one);
            }
        }
    }

    public static class IntSumReducer
            extends Reducer<Text, IntWritable, Text, IntWritable> {
        public void reduce(Text key, Iterable<IntWritable> values, Context context)
                throws IOException, InterruptedException {
            int sum = 0;
            for (IntWritable val : values) sum += val.get();
            context.write(key, new IntWritable(sum));
        }
    }
}`,
      },
      {
        title: "Spark equivalent — DataFrame API",
        language: "python",
        code: `# Spark DataFrame API (Catalyst-optimized)
from pyspark.sql.functions import explode, split, col, desc

df = spark.read.text("input.txt")
word_counts = (
    df.select(explode(split(col("value"), "\\\\s+")).alias("word"))
      .filter(col("word") != "")
      .groupBy("word")
      .count()
      .orderBy(desc("count"))
)
word_counts.show(20)

# Cache intermediate result for iterative use
word_counts.cache()

# Write as Parquet (columnar, compressed — preferred in CDP)
word_counts.write.mode("overwrite").parquet("s3a://bucket/word-counts/")`,
      },
      {
        title: "Spark job tuning tips",
        language: "bash",
        code: `# Submit Spark job on Kubernetes (CDE-style)
spark-submit \\
  --master k8s://https://k8s-api:443 \\
  --deploy-mode cluster \\
  --conf spark.executor.instances=4 \\
  --conf spark.executor.memory=8g \\
  --conf spark.executor.cores=2 \\
  --conf spark.sql.shuffle.partitions=200 \\  # default 200, tune to 2x-3x cores
  --conf spark.sql.adaptive.enabled=true \\    # AQE: auto-optimize at runtime
  --conf spark.sql.adaptive.coalescePartitions.enabled=true \\
  --conf spark.serializer=org.apache.spark.serializer.KryoSerializer \\
  my_job.py`,
      },
    ],
    interviewTips: [
      "MapReduce 3 phases cold: Map → Shuffle & Sort → Reduce. Intermediate results written to HDFS disk.",
      "Spark wins: in-memory, DAG (holistic optimization), pipelining (no disk between narrow transforms), Catalyst",
      "Hive = batch ETL (high latency, fault-tolerant); Impala = interactive queries (MPP, low latency, more RAM)",
      "RDD = low-level, type-safe via generics, fault-tolerant via lineage; DataFrame = Catalyst-optimized, preferred for ETL",
      "Narrow transforms (filter/map) pipellined in one stage; Wide transforms (groupBy/join) create shuffle + stage boundary",
      "In CDP: use CDE for Spark, not raw spark-submit; CDE gives you Airflow + monitoring + SDX integration",
    ],
  },

  // ─── JAVA CONCURRENCY ──────────────────────────────────
  {
    slug: "java-threading",
    title: "Java Threading & Multithreading",
    category: "Java",
    icon: "🧵",
    keyConcepts: [
      "Thread lifecycle: New → Runnable → Running → Blocked/Waiting → Terminated",
      "Thread vs Runnable vs Callable",
      "synchronized, volatile, wait/notify",
      "Thread vs Process",
      "Daemon threads",
    ],
    notes: `### Thread vs Process

| Aspect | Process | Thread |
|--------|---------|--------|
| Memory | Separate address space | Shared heap, own stack |
| Creation | Expensive (fork) | Lightweight |
| Communication | IPC (pipes, sockets) | Shared memory |
| Crash impact | Isolated | Can crash entire process |

### Thread Lifecycle
\**\**\`
NEW → (start()) → RUNNABLE → (scheduler) → RUNNING
  → BLOCKED (waiting for lock)
  → WAITING (wait(), join())
  → TIMED_WAITING (sleep(), wait(timeout))
  → TERMINATED (run() completes)
\**\**\`

### Creating Threads
1. **Extend Thread** — simple but can't extend another class
2. **Implement Runnable** — preferred, separates task from thread
3. **Implement Callable<V>** — returns a result, can throw checked exceptions

### Synchronization
- **synchronized** keyword — intrinsic lock on object/class
- **volatile** — visibility guarantee, no caching; NOT atomic for compound operations
- **wait/notify** — must be called inside synchronized block; wait releases the lock

### What is synchronization?
Synchronization ensures only one thread at a time can execute a critical section. In Java:
- **Synchronized method**: locks the \**this\** object (or Class object for static)
- **Synchronized block**: locks a specific object — more granular
- **Reentrant**: same thread can re-acquire a lock it already holds`,
    codeBlocks: [
      {
        title: "Print Odd and Even using Two Threads",
        language: "java",
        code: `public class OddEvenPrinter {
    private static final Object lock = new Object();
    private static int number = 1;
    private static final int MAX = 20;

    public static void main(String[] args) {
        Thread oddThread = new Thread(() -> {
            synchronized (lock) {
                while (number <= MAX) {
                    if (number % 2 != 0) {
                        System.out.println("Odd:  " + number++);
                        lock.notify();
                    } else {
                        try { lock.wait(); }
                        catch (InterruptedException e) { Thread.currentThread().interrupt(); }
                    }
                }
                lock.notify(); // wake up the other thread to finish
            }
        });

        Thread evenThread = new Thread(() -> {
            synchronized (lock) {
                while (number <= MAX) {
                    if (number % 2 == 0) {
                        System.out.println("Even: " + number++);
                        lock.notify();
                    } else {
                        try { lock.wait(); }
                        catch (InterruptedException e) { Thread.currentThread().interrupt(); }
                    }
                }
                lock.notify();
            }
        });

        oddThread.start();
        evenThread.start();
    }
}`,
      },
      {
        title: "Runnable vs Callable",
        language: "java",
        code: `// Runnable — no return value, no checked exceptions
Runnable task = () -> System.out.println("Hello from Runnable");

// Callable — returns a value, can throw exceptions
Callable<Integer> callable = () -> {
    Thread.sleep(1000);
    return 42;
};

ExecutorService executor = Executors.newSingleThreadExecutor();
Future<Integer> future = executor.submit(callable);
int result = future.get(); // blocks until result is ready
executor.shutdown();`,
      },
    ],
    interviewTips: [
      "Know the thread lifecycle states cold (NEW, RUNNABLE, BLOCKED, WAITING, TERMINATED)",
      "wait() releases the lock, sleep() does NOT",
      "Always call wait/notify inside a synchronized block",
      "The Odd-Even printer is a very common Cloudera interview question",
    ],
  },
  {
    slug: "blocking-queue",
    title: "Blocking Queue (wait/notify)",
    category: "Java",
    icon: "🚧",
    keyConcepts: [
      "wait() releases lock, notify() wakes one thread",
      "notifyAll() wakes all waiting threads",
      "ArrayBlockingQueue / LinkedBlockingQueue",
      "Bounded buffer pattern",
    ],
    notes: `### Blocking Queue Concept
A **blocking queue** is a thread-safe queue that:
- **Blocks on put()** when the queue is full (producer waits)
- **Blocks on take()** when the queue is empty (consumer waits)

### Built-in Java Implementations
- \**ArrayBlockingQueue\** — fixed-size, backed by array
- \**LinkedBlockingQueue\** — optionally bounded, backed by linked nodes
- \**PriorityBlockingQueue\** — unbounded, elements sorted by priority
- \**SynchronousQueue\** — zero-capacity, handoff between threads

### wait/notify Mechanics
- \**wait()\** — releases the lock, puts thread in WAITING state until notified
- \**notify()\** — wakes one arbitrary waiting thread (it still needs to reacquire the lock)
- \**notifyAll()\** — wakes all waiting threads (they compete for the lock)
- **Must be called inside a synchronized block** on the same object
- Always use a **while loop** (not if) to re-check condition after waking — spurious wakeups!`,
    codeBlocks: [
      {
        title: "Blocking Queue using wait/notify",
        language: "java",
        code: `public class BlockingQueue<T> {
    private final Queue<T> queue = new LinkedList<>();
    private final int capacity;

    public BlockingQueue(int capacity) {
        this.capacity = capacity;
    }

    public synchronized void put(T item) throws InterruptedException {
        while (queue.size() == capacity) {
            wait(); // queue full — producer waits
        }
        queue.add(item);
        notifyAll(); // wake consumers
    }

    public synchronized T take() throws InterruptedException {
        while (queue.isEmpty()) {
            wait(); // queue empty — consumer waits
        }
        T item = queue.poll();
        notifyAll(); // wake producers
        return item;
    }

    public synchronized int size() {
        return queue.size();
    }
}`,
      },
    ],
    interviewTips: [
      "Use while (not if) around wait() — spurious wakeups can happen",
      "notifyAll() is safer than notify() — avoids missed signals",
      "wait() RELEASES the lock, sleep() does NOT",
      "This is a core Cloudera coding question — practice writing it from scratch",
    ],
  },
  {
    slug: "job-scheduler",
    title: "Job Scheduler in Java",
    category: "Java",
    icon: "📅",
    keyConcepts: [
      "ScheduledExecutorService",
      "PriorityQueue-based scheduling",
      "Timer vs ScheduledExecutorService",
      "Cron-style scheduling",
    ],
    notes: `### ScheduledExecutorService
The modern way to schedule tasks in Java:
- \**schedule(Runnable, delay, unit)\** — one-shot delayed execution
- \**scheduleAtFixedRate(Runnable, initialDelay, period, unit)\** — repeat at fixed intervals
- \**scheduleWithFixedDelay(Runnable, initialDelay, delay, unit)\** — fixed delay between end of one and start of next

### Timer vs ScheduledExecutorService
| Feature | Timer | ScheduledExecutorService |
|---------|-------|--------------------------|
| Thread pool | Single thread | Configurable pool |
| Exception handling | Task exception kills timer | Isolated per task |
| Precision | Less precise | More precise |
| Recommendation | Legacy, avoid | Preferred |

### Custom Job Scheduler
A common interview question: build a scheduler that accepts jobs with scheduled times and executes them.
- Use a **PriorityQueue** (min-heap) ordered by execution time
- A worker thread sleeps until the next job's scheduled time
- Use \**wait(timeout)\** to sleep precisely`,
    codeBlocks: [
      {
        title: "Custom Job Scheduler",
        language: "java",
        code: `public class JobScheduler {
    private final PriorityQueue<Job> queue;
    private final Object lock = new Object();

    public JobScheduler() {
        this.queue = new PriorityQueue<>(Comparator.comparingLong(j -> j.executeAt));
        Thread worker = new Thread(this::run);
        worker.setDaemon(true);
        worker.start();
    }

    public void schedule(Runnable task, long delayMs) {
        long executeAt = System.currentTimeMillis() + delayMs;
        synchronized (lock) {
            queue.offer(new Job(task, executeAt));
            lock.notify(); // wake worker to re-evaluate next job
        }
    }

    private void run() {
        while (true) {
            synchronized (lock) {
                try {
                    while (queue.isEmpty()) lock.wait();

                    long now = System.currentTimeMillis();
                    Job next = queue.peek();
                    if (next.executeAt <= now) {
                        queue.poll();
                        next.task.run();
                    } else {
                        lock.wait(next.executeAt - now);
                    }
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    return;
                }
            }
        }
    }

    record Job(Runnable task, long executeAt) {}
}`,
      },
      {
        title: "ScheduledExecutorService usage",
        language: "java",
        code: `ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);

// One-shot after 5 seconds
scheduler.schedule(() -> System.out.println("One-shot!"), 5, TimeUnit.SECONDS);

// Repeat every 3 seconds (fixed rate)
scheduler.scheduleAtFixedRate(
    () -> System.out.println("Tick: " + LocalTime.now()),
    0, 3, TimeUnit.SECONDS
);

// Repeat with 2-second delay between executions
scheduler.scheduleWithFixedDelay(
    () -> System.out.println("Delayed tick"),
    0, 2, TimeUnit.SECONDS
);`,
      },
    ],
    interviewTips: [
      "Use PriorityQueue + wait(timeout) for custom scheduler",
      "Prefer ScheduledExecutorService over Timer in production",
      "fixedRate vs fixedDelay: rate measures from START, delay from END",
      "Worker thread should be daemon so JVM can exit",
    ],
  },
  {
    slug: "producer-consumer",
    title: "Producer-Consumer Pattern",
    category: "Java",
    icon: "🔄",
    keyConcepts: [
      "Bounded buffer",
      "wait/notify version",
      "BlockingQueue version",
      "Multiple producers/consumers",
    ],
    notes: `### The Pattern
Producers generate data and put it into a shared buffer. Consumers take data from the buffer and process it. The buffer has a fixed capacity.

**Problems to solve:**
1. Producer must wait if buffer is full
2. Consumer must wait if buffer is empty
3. Thread safety — no data corruption

### Two Implementations

**1. wait/notify** — low-level, educational, shows you understand mechanics
**2. BlockingQueue** — production-ready, concise, less error-prone

The BlockingQueue version is preferred in real code but interviewers want to see you can implement the wait/notify version.`,
    codeBlocks: [
      {
        title: "Producer-Consumer with wait/notify",
        language: "java",
        code: `public class ProducerConsumer {
    private static final int CAPACITY = 5;
    private final Queue<Integer> buffer = new LinkedList<>();
    private final Object lock = new Object();

    public void produce() throws InterruptedException {
        int value = 0;
        while (true) {
            synchronized (lock) {
                while (buffer.size() == CAPACITY) {
                    lock.wait();
                }
                buffer.add(value);
                System.out.println("Produced: " + value++);
                lock.notifyAll();
            }
            Thread.sleep(100);
        }
    }

    public void consume() throws InterruptedException {
        while (true) {
            synchronized (lock) {
                while (buffer.isEmpty()) {
                    lock.wait();
                }
                int value = buffer.poll();
                System.out.println("Consumed: " + value);
                lock.notifyAll();
            }
            Thread.sleep(200);
        }
    }

    public static void main(String[] args) {
        ProducerConsumer pc = new ProducerConsumer();
        new Thread(() -> { try { pc.produce(); } catch (InterruptedException e) {} }).start();
        new Thread(() -> { try { pc.consume(); } catch (InterruptedException e) {} }).start();
    }
}`,
      },
      {
        title: "Producer-Consumer with BlockingQueue",
        language: "java",
        code: `public class ProducerConsumerBQ {
    private final BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(5);

    public void produce() throws InterruptedException {
        int value = 0;
        while (true) {
            queue.put(value); // blocks if full
            System.out.println("Produced: " + value++);
            Thread.sleep(100);
        }
    }

    public void consume() throws InterruptedException {
        while (true) {
            int value = queue.take(); // blocks if empty
            System.out.println("Consumed: " + value);
            Thread.sleep(200);
        }
    }
}`,
      },
    ],
    interviewTips: [
      "Write the wait/notify version first, then mention BlockingQueue as the cleaner alternative",
      "Always use while loops around wait(), never if",
      "Use notifyAll() — notify() can cause missed wakeups with multiple producers/consumers",
      "Know that BlockingQueue.put() and take() handle all synchronization internally",
    ],
  },
  {
    slug: "thread-local",
    title: "ThreadLocal in Java",
    category: "Java",
    icon: "📌",
    keyConcepts: [
      "Per-thread isolated storage",
      "ThreadLocalMap inside each Thread",
      "Use cases: SimpleDateFormat, DB connections, user context",
      "Memory leak with thread pools",
      "InheritableThreadLocal",
    ],
    notes: `### What is ThreadLocal?
\**ThreadLocal<T>\** provides **per-thread isolated variables**. Each thread that accesses a ThreadLocal gets its own independent copy.

### How It Works Internally
- Each \**Thread\** object has a \**ThreadLocal.ThreadLocalMap\** field
- The map's keys are \**ThreadLocal\** instances (as WeakReferences)
- The map's values are the actual stored objects
- \**get()\** looks up the current thread's map → finds entry for this ThreadLocal

### Common Use Cases
1. **SimpleDateFormat** — not thread-safe, use ThreadLocal to give each thread its own instance
2. **Database connections** — per-thread connection in a transaction
3. **User context / request context** — store user info per request thread in web servers
4. **Transaction ID / Trace ID** — logging context

### Memory Leak Warning
In thread pools (e.g., Tomcat), threads are reused. If you set a ThreadLocal but never remove it:
- The value stays in the thread's map forever
- Can cause ClassLoader leaks in web apps
- **Always call \**threadLocal.remove()\** in a finally block**

### InheritableThreadLocal
Child threads inherit values from parent thread's InheritableThreadLocal. Useful for propagating context (e.g., trace IDs) to child threads.`,
    codeBlocks: [
      {
        title: "ThreadLocal usage",
        language: "java",
        code: `public class UserContext {
    private static final ThreadLocal<String> currentUser = new ThreadLocal<>();

    public static void set(String user) {
        currentUser.set(user);
    }

    public static String get() {
        return currentUser.get();
    }

    public static void clear() {
        currentUser.remove(); // IMPORTANT: prevent memory leaks
    }
}

// Usage in a web filter
public void doFilter(Request req, Response res, FilterChain chain) {
    try {
        UserContext.set(req.getHeader("X-User-Id"));
        chain.doFilter(req, res);
    } finally {
        UserContext.clear(); // always clean up
    }
}`,
      },
      {
        title: "ThreadLocal for SimpleDateFormat",
        language: "java",
        code: `// SimpleDateFormat is NOT thread-safe — use ThreadLocal
private static final ThreadLocal<SimpleDateFormat> dateFormat =
    ThreadLocal.withInitial(() -> new SimpleDateFormat("yyyy-MM-dd"));

public static String formatDate(Date date) {
    return dateFormat.get().format(date); // each thread gets its own instance
}`,
      },
    ],
    interviewTips: [
      "Key point: ThreadLocal gives each thread its own copy of a variable",
      "Internal: Thread has a ThreadLocalMap with WeakReference keys",
      "ALWAYS remove() in finally blocks when using thread pools",
      "Classic use cases: SimpleDateFormat, user context, trace IDs",
    ],
  },
  {
    slug: "hashtable-vs-chm",
    title: "HashTable vs ConcurrentHashMap",
    category: "Java",
    icon: "🔐",
    keyConcepts: [
      "HashTable: synchronized on every method",
      "ConcurrentHashMap: segment-level / CAS locking",
      "Null keys/values",
      "Fail-safe vs fail-fast iterators",
    ],
    notes: `### HashTable
- **Every method is synchronized** — locks the entire table
- **No null keys or values** allowed
- **Fail-fast iterator** — throws ConcurrentModificationException
- **Legacy class** (Java 1.0) — avoid in new code
- Performance bottleneck: all threads contend for one lock

### ConcurrentHashMap
- Uses **fine-grained locking** (not the whole table)
  - Java 7: **Segment-based** — table divided into 16 segments, each with its own lock
  - Java 8+: **Node-level CAS + synchronized** — lock individual bins (buckets), use CAS for updates
- **No null keys or values** (same as HashTable)
- **Weakly consistent iterator** — never throws CME, may not reflect latest updates
- **Much better concurrency** — multiple threads can read/write simultaneously

### How ConcurrentHashMap Works (Java 8+)
\**\**\`
Bucket 0: [Node] → [Node] → [Node]     ← synchronized on head node
Bucket 1: [TreeNode] → ...               ← treeified if > 8 nodes
Bucket 2: (empty)
Bucket 3: [Node]                         ← CAS for simple insert
...
\**\**\`

1. **Read operations** (\**get\**): NO locking, use volatile reads
2. **Write operations** (\**put\**): CAS on empty bucket; synchronized on head node if occupied
3. **Treeification**: if a bucket has > 8 entries (and table size ≥ 64), convert to red-black tree for O(log n) lookup

### Key Differences

| Feature | HashTable | ConcurrentHashMap |
|---------|-----------|-------------------|
| Locking | Whole table | Per-bucket (CAS + sync) |
| Null key/value | Not allowed | Not allowed |
| Performance | Poor (single lock) | Excellent (fine-grained) |
| Iterator | Fail-fast | Weakly consistent |
| Since | Java 1.0 | Java 1.5 |
| Use in new code | No | Yes |

### Also: Collections.synchronizedMap()
Wraps any Map with synchronized methods. Same performance problem as HashTable (one lock). Prefer ConcurrentHashMap.`,
    codeBlocks: [
      {
        title: "ConcurrentHashMap operations",
        language: "java",
        code: `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();

// Atomic compound operations (Java 8+)
map.putIfAbsent("key", 0);
map.compute("key", (k, v) -> v == null ? 1 : v + 1);
map.merge("key", 1, Integer::sum); // atomic increment

// Safe iteration — no ConcurrentModificationException
for (Map.Entry<String, Integer> entry : map.entrySet()) {
    // weakly consistent — may not see concurrent modifications
    System.out.println(entry.getKey() + " = " + entry.getValue());
}

// Bulk operations (Java 8+)
map.forEach(2, (k, v) -> System.out.println(k + "=" + v)); // parallel with threshold 2
long sum = map.reduceValues(2, Long::sum);`,
      },
    ],
    interviewTips: [
      "HashTable locks the entire table; ConcurrentHashMap locks individual buckets",
      "Java 8 CHM uses CAS for empty buckets, synchronized on head node for occupied ones",
      "Neither allows null keys or values (unlike HashMap which allows one null key)",
      "This is a very frequent Cloudera coding round question",
    ],
  },
  {
    slug: "executor-service",
    title: "ExecutorService & Thread Pools",
    category: "Java",
    icon: "🏊",
    keyConcepts: [
      "ThreadPoolExecutor parameters",
      "Fixed, Cached, Scheduled, Single pools",
      "Future and CompletableFuture",
      "Rejection policies",
    ],
    notes: `### Why Thread Pools?
Creating a new Thread per task is expensive (OS-level thread creation). Thread pools reuse a fixed number of threads.

### ThreadPoolExecutor Parameters
\**\**\`java
new ThreadPoolExecutor(
    corePoolSize,     // threads kept alive even when idle
    maximumPoolSize,  // max threads allowed
    keepAliveTime,    // idle time before extra threads terminate
    timeUnit,
    workQueue,        // queue for pending tasks
    threadFactory,    // custom thread creation
    rejectionHandler  // what to do when pool + queue are full
)
\**\**\`

### Pre-built Pools
- \**Executors.newFixedThreadPool(n)\** — exactly n threads, unbounded queue
- \**Executors.newCachedThreadPool()\** — 0 core, Integer.MAX_VALUE max, SynchronousQueue
- \**Executors.newSingleThreadExecutor()\** — 1 thread, guarantees ordering
- \**Executors.newScheduledThreadPool(n)\** — for delayed/periodic tasks

### Rejection Policies (when queue is full)
1. **AbortPolicy** (default) — throws RejectedExecutionException
2. **CallerRunsPolicy** — caller thread runs the task (backpressure)
3. **DiscardPolicy** — silently drops the task
4. **DiscardOldestPolicy** — drops oldest queued task, retries

### Future vs CompletableFuture
- \**Future\** — blocking \**get()\**, no chaining, limited
- \**CompletableFuture\** — non-blocking, composable, supports \**thenApply\**, \**thenCombine\**, \**exceptionally\**`,
    codeBlocks: [
      {
        title: "ExecutorService patterns",
        language: "java",
        code: `// Fixed thread pool
ExecutorService pool = Executors.newFixedThreadPool(4);

// Submit tasks
Future<String> future = pool.submit(() -> {
    Thread.sleep(1000);
    return "Result";
});
String result = future.get(); // blocks until done

// CompletableFuture — non-blocking composition
CompletableFuture.supplyAsync(() -> fetchUser(id), pool)
    .thenApply(user -> enrichUser(user))
    .thenAccept(user -> saveUser(user))
    .exceptionally(ex -> { log.error("Failed", ex); return null; });

// Shutdown gracefully
pool.shutdown();
if (!pool.awaitTermination(60, TimeUnit.SECONDS)) {
    pool.shutdownNow();
}`,
      },
      {
        title: "Custom ThreadPoolExecutor",
        language: "java",
        code: `ThreadPoolExecutor executor = new ThreadPoolExecutor(
    4,                              // core pool size
    8,                              // max pool size
    60L, TimeUnit.SECONDS,          // keep-alive for idle threads
    new ArrayBlockingQueue<>(100),  // bounded queue
    new ThreadPoolExecutor.CallerRunsPolicy() // backpressure
);

// Monitor pool
System.out.println("Active: " + executor.getActiveCount());
System.out.println("Queued: " + executor.getQueue().size());
System.out.println("Completed: " + executor.getCompletedTaskCount());`,
      },
    ],
    interviewTips: [
      "Know all 7 ThreadPoolExecutor constructor parameters",
      "Fixed pool for predictable load; Cached for short-lived burst tasks",
      "CallerRunsPolicy provides natural backpressure",
      "CompletableFuture enables non-blocking async chains",
    ],
  },
  {
    slug: "java-oop",
    title: "Overloading vs Overriding",
    category: "Java",
    icon: "🎭",
    keyConcepts: [
      "Overloading: same name, different parameters (compile-time)",
      "Overriding: same signature in subclass (runtime)",
      "Covariant return types",
      "Dynamic dispatch",
    ],
    notes: `### Method Overloading (Compile-time Polymorphism)
- Same method name, **different parameter list** (number, type, or order)
- Resolved at **compile time** based on reference type
- Can have different return types (but not used for resolution)
- Can change access modifiers freely
- Can be in the same class or subclass

### Method Overriding (Runtime Polymorphism)
- Same method signature (name + parameters) in a **subclass**
- Resolved at **runtime** based on actual object type (**dynamic dispatch**)
- Return type must be same or **covariant** (subtype)
- Access modifier must be **same or wider** (private → protected → public)
- Cannot override: \**static\**, \**final\**, \**private\** methods
- Use \**@Override\** annotation to catch mistakes at compile time

### Dynamic Dispatch
When you call a method on a superclass reference pointing to a subclass object, Java calls the **overridden** version at runtime:
\**\**\`
Animal a = new Dog();
a.speak(); // calls Dog.speak(), not Animal.speak()
\**\**\`
The JVM uses the **vtable** (virtual method table) to look up the correct method at runtime.

### Covariant Return Types
An overriding method can return a subtype of the original return type:
\**\**\`java
class Animal { Animal create() { return new Animal(); } }
class Dog extends Animal { Dog create() { return new Dog(); } } // OK: Dog is subtype of Animal
\**\**\``,
    codeBlocks: [
      {
        title: "Overloading vs Overriding",
        language: "java",
        code: `class Animal {
    // Overloaded methods (different params)
    void speak() { System.out.println("..."); }
    void speak(int times) { for (int i = 0; i < times; i++) speak(); }
    void speak(String sound) { System.out.println(sound); }

    Animal create() { return new Animal(); }
}

class Dog extends Animal {
    @Override
    void speak() { System.out.println("Woof!"); } // overriding

    @Override
    Dog create() { return new Dog(); } // covariant return type
}

// Dynamic dispatch demo
Animal a = new Dog();
a.speak();       // prints "Woof!" — runtime dispatch to Dog.speak()
a.speak(3);      // prints "Woof!" 3 times — overloaded method in Animal calls speak()
a.speak("Bark"); // prints "Bark" — overloaded, resolved at compile time`,
      },
    ],
    interviewTips: [
      "Overloading = compile-time (same name, different params); Overriding = runtime (same signature, subclass)",
      "Dynamic dispatch: method called depends on actual object, not reference type",
      "Overriding rules: wider access, covariant return, cannot override static/final/private",
      "Static methods are hidden, not overridden",
    ],
  },

  // ─── DATA STRUCTURES ───────────────────────────────────
  {
    slug: "lru-cache",
    title: "LRU Cache",
    category: "DS",
    icon: "📦",
    keyConcepts: [
      "Least Recently Used eviction",
      "O(1) get and put",
      "HashMap + Doubly Linked List",
      "LinkedHashMap shortcut",
    ],
    notes: `### LRU Cache
An LRU cache evicts the **least recently used** entry when the cache is full.

**Requirements:**
- \**get(key)\** → returns value, marks as most recently used. O(1)
- \**put(key, value)\** → inserts/updates. If full, evicts LRU entry. O(1)

### Approach 1: LinkedHashMap (Java shortcut)
Java's \**LinkedHashMap\** maintains insertion order (or access order with a flag). Override \**removeEldestEntry\** to auto-evict.

### Approach 2: HashMap + Doubly Linked List (manual)
- **HashMap<Key, Node>** for O(1) lookup
- **Doubly Linked List** for O(1) removal and insertion at head/tail
- Head = most recently used, Tail = least recently used
- On get: move node to head
- On put: add to head; if full, remove tail`,
    codeBlocks: [
      {
        title: "LRU Cache — LinkedHashMap approach",
        language: "java",
        code: `class LRUCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;

    public LRUCache(int capacity) {
        super(capacity, 0.75f, true); // true = access-order
        this.capacity = capacity;
    }

    @Override
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > capacity;
    }
}`,
      },
      {
        title: "LRU Cache — HashMap + Doubly Linked List",
        language: "java",
        code: `class LRUCache {
    private final int capacity;
    private final Map<Integer, Node> map;
    private final Node head, tail; // sentinel nodes

    static class Node {
        int key, value;
        Node prev, next;
        Node(int k, int v) { key = k; value = v; }
    }

    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.map = new HashMap<>();
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }

    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        remove(node);
        addToHead(node);
        return node.value;
    }

    public void put(int key, int value) {
        if (map.containsKey(key)) {
            Node node = map.get(key);
            node.value = value;
            remove(node);
            addToHead(node);
        } else {
            if (map.size() == capacity) {
                Node lru = tail.prev;
                remove(lru);
                map.remove(lru.key);
            }
            Node node = new Node(key, value);
            map.put(key, node);
            addToHead(node);
        }
    }

    private void addToHead(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
}`,
      },
    ],
    interviewTips: [
      "Mention BOTH approaches — LinkedHashMap shortcut + manual implementation",
      "Manual: sentinel head/tail nodes simplify edge cases (no null checks)",
      "This is the #1 most-asked Cloudera DS question",
      "Know that LinkedHashMap(cap, 0.75f, true) enables access-order mode",
    ],
  },
  {
    slug: "lfu-cache",
    title: "LFU Cache",
    category: "DS",
    icon: "📊",
    keyConcepts: [
      "Least Frequently Used eviction",
      "O(1) get and put",
      "Two HashMaps + frequency-keyed DLL buckets",
      "minFreq tracker",
    ],
    notes: `### LFU Cache
An LFU cache evicts the **least frequently used** entry. Ties broken by LRU (least recently used among same frequency).

**Data Structures:**
1. \**Map<Key, Node>\** — O(1) key lookup
2. \**Map<Freq, DoublyLinkedList>\** — each frequency has its own LRU list
3. \**int minFreq\** — tracks the lowest frequency for O(1) eviction

**Operations:**
- \**get(key)\**: look up node, increment its frequency, move to new frequency list
- \**put(key, value)\**: if exists, update + increment freq. If new and full, evict from minFreq list's tail. Add with freq=1, set minFreq=1.`,
    codeBlocks: [
      {
        title: "LFU Cache Implementation",
        language: "java",
        code: `class LFUCache {
    private final int capacity;
    private int minFreq;
    private final Map<Integer, Node> keyMap;
    private final Map<Integer, DLinkedList> freqMap;

    static class Node {
        int key, value, freq;
        Node prev, next;
        Node(int k, int v) { key = k; value = v; freq = 1; }
    }

    static class DLinkedList {
        Node head, tail;
        int size;
        DLinkedList() {
            head = new Node(0, 0);
            tail = new Node(0, 0);
            head.next = tail;
            tail.prev = head;
        }
        void addFirst(Node node) {
            node.next = head.next;
            node.prev = head;
            head.next.prev = node;
            head.next = node;
            size++;
        }
        Node removeLast() {
            Node last = tail.prev;
            remove(last);
            return last;
        }
        void remove(Node node) {
            node.prev.next = node.next;
            node.next.prev = node.prev;
            size--;
        }
    }

    public LFUCache(int capacity) {
        this.capacity = capacity;
        this.minFreq = 0;
        this.keyMap = new HashMap<>();
        this.freqMap = new HashMap<>();
    }

    public int get(int key) {
        if (!keyMap.containsKey(key)) return -1;
        Node node = keyMap.get(key);
        updateFreq(node);
        return node.value;
    }

    public void put(int key, int value) {
        if (capacity == 0) return;
        if (keyMap.containsKey(key)) {
            Node node = keyMap.get(key);
            node.value = value;
            updateFreq(node);
        } else {
            if (keyMap.size() == capacity) {
                DLinkedList minList = freqMap.get(minFreq);
                Node evict = minList.removeLast();
                keyMap.remove(evict.key);
            }
            Node node = new Node(key, value);
            keyMap.put(key, node);
            freqMap.computeIfAbsent(1, k -> new DLinkedList()).addFirst(node);
            minFreq = 1;
        }
    }

    private void updateFreq(Node node) {
        int oldFreq = node.freq;
        DLinkedList oldList = freqMap.get(oldFreq);
        oldList.remove(node);
        if (oldFreq == minFreq && oldList.size == 0) minFreq++;
        node.freq++;
        freqMap.computeIfAbsent(node.freq, k -> new DLinkedList()).addFirst(node);
    }
}`,
      },
    ],
    interviewTips: [
      "LFU = frequency-based (vs LRU = recency-based). Ties broken by LRU.",
      "Three structures: keyMap, freqMap, minFreq integer",
      "O(1) eviction: just remove tail from freqMap.get(minFreq)",
      "When a new key is added, minFreq resets to 1",
    ],
  },
  {
    slug: "hashmap-impl",
    title: "Implement a HashMap",
    category: "DS",
    icon: "🗂️",
    keyConcepts: [
      "Array of buckets (linked list / tree)",
      "hashCode() and index calculation",
      "Load factor and resize",
      "Collision handling: chaining vs open addressing",
      "Java 8: treeify at 8 nodes",
    ],
    notes: `### HashMap Internals

**Structure:** Array of buckets. Each bucket is a linked list (or red-black tree in Java 8+ when > 8 nodes).

**Index calculation:**
\**\**\`
int hash = key.hashCode();
int index = hash & (table.length - 1);  // table length is always power of 2
\**\**\`

**Load factor:** default 0.75. When size > capacity * loadFactor, resize (double array, rehash all entries).

**Collision handling:**
1. **Separate chaining** (Java's approach) — linked list at each bucket
2. **Open addressing** — probe for next empty slot (linear, quadratic, double hashing)

**Java 8 Treeification:** If a bucket has > 8 entries (and table ≥ 64), convert linked list to red-black tree → O(log n) instead of O(n).

### Storing Custom Objects in HashMap
For a custom object to work as a HashMap key:
1. Override \**hashCode()\** — equal objects MUST have equal hash codes
2. Override \**equals()\** — defines logical equality
3. Make the key immutable (or at least the fields used in hashCode/equals)

**Contract:** If \**a.equals(b)\**, then \**a.hashCode() == b.hashCode()\**. The reverse is NOT required.

### Does HashMap maintain insertion order?
**No.** HashMap does not guarantee any order. Use:
- \**LinkedHashMap\** for insertion order (or access order)
- \**TreeMap\** for sorted key order`,
    codeBlocks: [
      {
        title: "Simple HashMap Implementation",
        language: "java",
        code: `public class MyHashMap<K, V> {
    private static final int DEFAULT_CAPACITY = 16;
    private static final float LOAD_FACTOR = 0.75f;

    private Node<K, V>[] table;
    private int size;

    static class Node<K, V> {
        final int hash;
        final K key;
        V value;
        Node<K, V> next;
        Node(int hash, K key, V value, Node<K, V> next) {
            this.hash = hash; this.key = key;
            this.value = value; this.next = next;
        }
    }

    @SuppressWarnings("unchecked")
    public MyHashMap() {
        table = new Node[DEFAULT_CAPACITY];
    }

    private int indexOf(int hash) {
        return hash & (table.length - 1);
    }

    public V get(K key) {
        int hash = key == null ? 0 : key.hashCode();
        int idx = indexOf(hash);
        for (Node<K, V> n = table[idx]; n != null; n = n.next) {
            if (n.hash == hash && (n.key == key || (key != null && key.equals(n.key))))
                return n.value;
        }
        return null;
    }

    public void put(K key, V value) {
        int hash = key == null ? 0 : key.hashCode();
        int idx = indexOf(hash);
        for (Node<K, V> n = table[idx]; n != null; n = n.next) {
            if (n.hash == hash && (n.key == key || (key != null && key.equals(n.key)))) {
                n.value = value;
                return;
            }
        }
        table[idx] = new Node<>(hash, key, value, table[idx]);
        if (++size > table.length * LOAD_FACTOR) resize();
    }

    @SuppressWarnings("unchecked")
    private void resize() {
        Node<K, V>[] oldTable = table;
        table = new Node[oldTable.length * 2];
        size = 0;
        for (Node<K, V> head : oldTable) {
            for (Node<K, V> n = head; n != null; n = n.next) {
                put(n.key, n.value);
            }
        }
    }
}`,
      },
      {
        title: "Custom object as HashMap key",
        language: "java",
        code: `public class Employee {
    private final int id;
    private final String name;

    public Employee(int id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Employee e)) return false;
        return id == e.id && Objects.equals(name, e.name);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, name);
    }
}

// Now safe to use as key:
Map<Employee, String> map = new HashMap<>();
map.put(new Employee(1, "Alice"), "Engineering");
map.get(new Employee(1, "Alice")); // returns "Engineering"`,
      },
    ],
    interviewTips: [
      "Know the index formula: hash & (length - 1). Table size is always power of 2.",
      "hashCode/equals contract: equal objects MUST have equal hash codes",
      "Java 8 treeifies at TREEIFY_THRESHOLD=8, untreeifies at 6",
      "HashMap does NOT maintain insertion order — use LinkedHashMap",
    ],
  },
  {
    slug: "trie",
    title: "Trie Data Structure",
    category: "DS",
    icon: "🌳",
    keyConcepts: [
      "Prefix tree",
      "TrieNode with children array/map",
      "insert / search / startsWith",
      "Word frequency ranking",
      "Autocomplete",
    ],
    notes: `### What is a Trie?
A **Trie** (prefix tree) is a tree data structure for efficient string operations:
- **Insert:** O(L) where L = word length
- **Search:** O(L)
- **Prefix search (startsWith):** O(L)
- **Space:** Can be large, but shared prefixes save space

### Structure
Each node has:
- An array/map of children (one per character)
- A boolean \**isEnd\** marking end of a valid word
- Optionally: a count for frequency tracking

### Use Cases
1. **Autocomplete** — find all words with a given prefix
2. **Spell checker** — check if word exists
3. **Word frequency ranking** — store counts, traverse to rank
4. **IP routing** — longest prefix match
5. **Word games** — Boggle, Scrabble

### Word Frequency with Trie
For the interview question "Given a paragraph, calculate word frequency and rank words":
1. Split paragraph into words
2. Insert each word into Trie, incrementing count at end node
3. Traverse Trie to collect all (word, count) pairs
4. Sort by count descending → ranked frequency`,
    codeBlocks: [
      {
        title: "Trie Implementation",
        language: "java",
        code: `class Trie {
    private final TrieNode root = new TrieNode();

    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd;
        int count; // for frequency tracking
    }

    public void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null)
                node.children[idx] = new TrieNode();
            node = node.children[idx];
        }
        node.isEnd = true;
        node.count++;
    }

    public boolean search(String word) {
        TrieNode node = find(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return find(prefix) != null;
    }

    private TrieNode find(String str) {
        TrieNode node = root;
        for (char c : str.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) return null;
            node = node.children[idx];
        }
        return node;
    }

    // Collect all words with frequencies
    public List<Map.Entry<String, Integer>> getAllWords() {
        List<Map.Entry<String, Integer>> result = new ArrayList<>();
        dfs(root, new StringBuilder(), result);
        result.sort((a, b) -> b.getValue() - a.getValue()); // rank by frequency
        return result;
    }

    private void dfs(TrieNode node, StringBuilder sb,
                     List<Map.Entry<String, Integer>> result) {
        if (node.isEnd) result.add(Map.entry(sb.toString(), node.count));
        for (int i = 0; i < 26; i++) {
            if (node.children[i] != null) {
                sb.append((char) ('a' + i));
                dfs(node.children[i], sb, result);
                sb.deleteCharAt(sb.length() - 1);
            }
        }
    }
}`,
      },
      {
        title: "Word frequency from paragraph",
        language: "java",
        code: `// Using HashMap (simpler approach for the interview)
public Map<String, Integer> wordFrequency(String paragraph) {
    String[] words = paragraph.toLowerCase().replaceAll("[^a-z ]", "").split("\\\\s+");
    Map<String, Integer> freq = new HashMap<>();
    for (String w : words) freq.merge(w, 1, Integer::sum);
    return freq;
}

// Rank by frequency
public List<String> rankByFrequency(Map<String, Integer> freq) {
    return freq.entrySet().stream()
        .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
        .map(Map.Entry::getKey)
        .collect(Collectors.toList());
}`,
      },
    ],
    interviewTips: [
      "Trie gives O(L) operations vs O(N*L) for brute force search",
      "For word frequency, HashMap is simpler but Trie also works and shows depth",
      "Mention autocomplete as the primary Trie use case",
      "Remove duplicates without aux DS: sort in-place + compare adjacent",
    ],
  },
  {
    slug: "java-memory-model",
    title: "Java Memory Model (JMM)",
    category: "Java",
    icon: "🧠",
    keyConcepts: [
      "Heap vs Stack vs Metaspace",
      "volatile keyword",
      "happens-before relationship",
      "Instruction reordering",
      "Thread vs Process memory",
    ],
    notes: `### Memory Areas

**Stack** (per thread):
- Method frames, local variables, references
- Fast allocation/deallocation (LIFO)
- Size: -Xss (default ~512KB–1MB per thread)

**Heap** (shared):
- Objects and arrays
- Managed by Garbage Collector
- Divided into: Young Gen (Eden + Survivor) and Old Gen
- Size: -Xms (initial), -Xmx (max)

**Metaspace** (off-heap, since Java 8):
- Class metadata, method bytecode
- Replaced PermGen (which had fixed size)
- Grows dynamically, limited by -XX:MaxMetaspaceSize

### Java Memory Model (JMM)
The JMM defines rules for how threads interact through memory:

**Problem:** Each thread can cache variables in CPU registers/caches. Without JMM rules, one thread might not see another thread's writes.

**volatile:**
- Guarantees **visibility** — writes are immediately visible to all threads
- Prevents **instruction reordering** around volatile accesses
- Does NOT provide atomicity for compound operations (i++ is NOT atomic even with volatile)
- Use when: flag variables, double-checked locking (DCL) singleton

**happens-before relationship:**
A guarantee that memory writes by one action are visible to another action:
1. **Program order** — within a thread, each action happens-before the next
2. **Monitor lock** — unlock happens-before subsequent lock
3. **volatile** — write happens-before subsequent read
4. **Thread start** — \**start()\** call happens-before any action in the started thread
5. **Thread join** — all actions in a thread happen-before \**join()\** returns

**Instruction Reordering:**
The JVM/CPU may reorder instructions for performance as long as single-threaded semantics are preserved. This can break multi-threaded code:
\**\**\`java
// Thread 1:       // Thread 2:
x = 1;             if (ready)
ready = true;          print(x); // might print 0 without volatile!
\**\**\`
Making \**ready\** volatile prevents this reordering.`,
    codeBlocks: [
      {
        title: "Volatile and visibility",
        language: "java",
        code: `// Without volatile, the reader thread might loop forever
// because it caches 'running' in a register
class VisibilityDemo {
    private volatile boolean running = true; // volatile ensures visibility

    public void stop() { running = false; }

    public void run() {
        while (running) {
            // do work
        }
        System.out.println("Stopped!");
    }
}

// Double-Checked Locking Singleton (volatile required!)
class Singleton {
    private static volatile Singleton instance;

    public static Singleton getInstance() {
        if (instance == null) {
            synchronized (Singleton.class) {
                if (instance == null) {
                    instance = new Singleton(); // volatile prevents partial construction
                }
            }
        }
        return instance;
    }
}`,
      },
    ],
    interviewTips: [
      "Stack = per-thread (local vars), Heap = shared (objects), Metaspace = class metadata",
      "volatile provides visibility + ordering, NOT atomicity",
      "happens-before is the foundation of JMM — know the 5 rules",
      "DCL singleton requires volatile to prevent seeing partially constructed object",
    ],
  },
  {
    slug: "gc-tuning",
    title: "Garbage Collection & Tuning",
    category: "Java",
    icon: "🗑️",
    keyConcepts: [
      "Generational GC: Young Gen → Old Gen",
      "G1GC (default since Java 9)",
      "ZGC (low latency)",
      "Key flags: -Xmx, -Xms, -XX:+UseG1GC",
      "GC log analysis",
    ],
    notes: `### Generational Hypothesis
Most objects die young. So the heap is divided:
- **Young Generation** (Eden + S0, S1 survivor spaces) — short-lived objects
  - Minor GC (fast, frequent) collects here
- **Old Generation** — long-lived objects promoted from Young Gen
  - Major GC / Full GC (slow, infrequent) collects here

### GC Algorithms

**Serial GC** (-XX:+UseSerialGC)
- Single-threaded, stop-the-world. Good for small heaps / single-core.

**Parallel GC** (-XX:+UseParallelGC)
- Multi-threaded young + old gen collection. Throughput-oriented.

**G1GC** (-XX:+UseG1GC) — Default since Java 9
- Divides heap into equal-sized regions (not fixed young/old)
- Collects regions with most garbage first ("Garbage First")
- Pause time target: -XX:MaxGCPauseMillis=200 (default)
- Good balance of throughput and latency

**ZGC** (-XX:+UseZGC)
- Ultra-low latency: < 1ms pauses regardless of heap size
- Concurrent — almost no stop-the-world pauses
- Good for large heaps (multi-TB)
- Production-ready since Java 15

### Key Tuning Flags
\**\**\`
-Xms512m              # Initial heap size
-Xmx4g                # Maximum heap size
-XX:+UseG1GC          # Use G1 collector
-XX:MaxGCPauseMillis=100  # Target pause time for G1
-XX:+PrintGCDetails   # (Java 8) Print GC details
-Xlog:gc*             # (Java 9+) GC logging
-XX:NewRatio=2        # Old:Young ratio (2 means Old is 2x Young)
-XX:SurvivorRatio=8   # Eden:Survivor ratio
\**\**\`

### GC Log Analysis
Look for:
1. **GC frequency** — too frequent Minor GCs? Increase Young Gen
2. **Pause times** — long pauses? Switch to G1/ZGC, reduce heap
3. **Full GC** — if happening often, you have a memory issue
4. **Promotion rate** — objects moving to Old Gen too fast? Increase survivor space`,
    codeBlocks: [
      {
        title: "GC tuning example",
        language: "bash",
        code: `# Production JVM settings example
java -Xms2g -Xmx2g \\
     -XX:+UseG1GC \\
     -XX:MaxGCPauseMillis=100 \\
     -XX:+ParallelRefProcEnabled \\
     -Xlog:gc*:file=gc.log:time,uptime,level,tags \\
     -jar myapp.jar

# Analyze GC logs
# Look for: [GC pause (G1 Evacuation Pause) (young) 512M->128M(2048M), 0.015 secs]
# This means: Young GC, freed 384MB, took 15ms`,
      },
    ],
    interviewTips: [
      "Know the generational model: Eden → Survivor → Old Gen",
      "G1GC is the default; ZGC for ultra-low latency",
      "Key flags: -Xmx, -Xms, -XX:MaxGCPauseMillis",
      "Full GC is bad — often means memory leak or undersized heap",
    ],
  },

  // ─── APACHE ECOSYSTEM ───────────────────────────────────────
  {
    slug: "apache-ecosystem",
    title: "Apache Big Data Ecosystem",
    category: "Cloudera",
    icon: "🪶",
    keyConcepts: [
      "Apache Hadoop — distributed storage (HDFS) + resource management (YARN) + batch processing (MapReduce)",
      "Apache Spark — in-memory distributed compute; replacement for MapReduce",
      "Apache Hive — SQL interface over Hadoop; batch ETL queries",
      "Apache Impala — low-latency SQL on HDFS/Iceberg; real-time interactive queries",
      "Apache HBase — NoSQL column-family store on HDFS; random read/write at scale",
      "Apache Kafka — distributed, fault-tolerant pub/sub event streaming platform",
      "Apache Flink — stateful stream + batch processing; exactly-once semantics",
      "Apache NiFi — visual drag-and-drop data ingestion/routing flows",
      "Apache Airflow — Python-based workflow orchestration (DAGs)",
      "Apache Atlas — metadata management and data lineage governance",
      "Apache Ranger — centralised authorization (policies, masking, row-filters)",
      "Apache ZooKeeper — distributed coordination: leader election, config, locks",
      "Apache Phoenix — SQL skin over HBase; turns NoSQL into JDBC-accessible store",
      "Apache Iceberg — open table format for huge analytic datasets; ACID on object storage",
    ],
    notes: `## What is the Apache Software Foundation?

The **Apache Software Foundation (ASF)** is a non-profit that stewards hundreds of open-source projects. In the data world, Apache projects are the building blocks of every major data platform — including Cloudera CDP, Amazon EMR, Databricks, and Confluent.

Think of them like LEGO bricks: each Apache project solves one specific problem, and real-world platforms snap several of them together.

---

## The Big Picture — How They Fit Together

\`\`\`
Raw Data Sources  →  Ingest  →  Store  →  Process  →  Serve  →  Govern
   (APIs, DBs,       NiFi      HDFS/     Spark/      Hive/    Atlas /
    IoT, logs)       Kafka     S3/HBase  Flink       Impala   Ranger
                                          Airflow
\`\`\`

---

## Core Storage & Resource Layer

### Apache Hadoop
**What it is:** The original "big data" framework (2006). Three core pieces:
- **HDFS** (Hadoop Distributed File System) — splits files into blocks (128 MB) and stores them across many servers with replication (default 3×). Like a hard drive spread across a warehouse of computers.
- **YARN** (Yet Another Resource Negotiator) — the cluster's traffic cop. Decides which app gets how many CPU cores and RAM.
- **MapReduce** — batch compute model: *Map* (transform each record) → shuffle → *Reduce* (aggregate). Slow but reliable.

**Real-world example:** Netflix used HDFS to store petabytes of viewing logs. A nightly MapReduce job would count total play-events per title to power the "Trending Now" feature.

**In Cloudera CDP:** HDFS is still the on-prem storage backbone. In Public Cloud, S3/ADLS replaces HDFS, but YARN still manages compute.

---

### Apache ZooKeeper
**What it is:** A highly-available coordination service for distributed systems. Think of it as the referee/registry that all other services phone home to.

Provides: distributed locks, leader election, configuration storage, service discovery.

**Real-world example:** When a Kafka broker restarts, ZooKeeper holds an election to choose which broker becomes the new partition leader — without manual intervention.

**In Cloudera CDP:** HBase, Kafka, and older Hadoop services all depend on ZooKeeper for coordination.

---

## SQL / Query Engines

### Apache Hive
**What it is:** A SQL interface that compiles queries into MapReduce (or Tez/Spark) jobs running on HDFS. Invented at Facebook. Best for large, complex batch ETL.

**Real-world example:** A retail company runs a nightly Hive job that joins 6 months of transaction logs (10 TB) with the product catalog to build a denormalised reporting table. Runs for 2 hours — acceptable because it's overnight.

**Key concept — Hive Metastore (HMS):** A relational DB (usually MySQL/Postgres) that stores table schemas, partition info, and file locations. **All other tools (Spark, Impala, CDE) share the same HMS** — they all "see" the same tables.

**In Cloudera CDP:** CDW Database Catalogs are backed by HMS. Hive LLAP VWs are for heavy ETL.

---

### Apache Impala
**What it is:** A massively parallel SQL engine that reads directly from HDFS/S3/Iceberg **without** converting to MapReduce. Sub-second to seconds for interactive queries. Built at Cloudera (2012).

**Real-world example:** A data analyst opens a BI tool (Tableau), selects a date range, and Impala returns a summary of 500 million rows in 800 ms — fast enough to feel like a live filter.

**Hive vs Impala — when to use which:**
| | Hive | Impala |
|---|---|---|
| Best for | Large batch ETL, complex transforms | Interactive BI, ad-hoc queries |
| Latency | Minutes–hours | Sub-second–seconds |
| Memory | Disk-spill tolerant | In-memory; can OOM on huge queries |
| Fault tolerance | Yes (restarts tasks) | No mid-query restart |

---

## Distributed Compute

### Apache Spark
**What it is:** The modern replacement for MapReduce. Keeps data in **memory (RDDs/DataFrames)** across iterations — 10–100× faster than MapReduce for iterative workloads (ML, graph, streaming).

Core APIs: **DataFrame/Dataset** (structured), **RDD** (low-level), **Spark SQL**, **Structured Streaming**, **MLlib** (ML), **GraphX**.

**Real-world example:** Uber runs Spark to process 100 GB of GPS ping data every 15 minutes. It joins driver locations with surge-zone polygons (a geospatial join), updates pricing, and writes results back — all in under 5 minutes.

**In Cloudera CDP:** CDE (Cloudera Data Engineering) is the managed Spark service with Airflow orchestration.

---

### Apache Flink
**What it is:** A streaming-first distributed engine. Where Spark does "micro-batch" streaming (tiny batches every N seconds), Flink processes **each event as it arrives** — true record-at-a-time streaming with **exactly-once** guarantees.

**Real-world example:** A bank's fraud detection system uses Flink to check every credit-card swipe within 50 ms against patterns (3 swipes in 10 seconds in 2 different countries). If triggered, the card is blocked in real time before the transaction clears.

**Spark Streaming vs Flink:**
| | Spark Streaming | Flink |
|---|---|---|
| Model | Micro-batch | True event-at-a-time |
| Latency | ~100ms–1s | <10ms |
| State management | Limited | Rich, exactly-once |

---

## Data Ingestion / Movement

### Apache Kafka
**What it is:** A distributed, durable **pub/sub message bus** optimised for high-throughput event streaming. Producers write events to **topics** (think named queues). Consumers read from topics at their own pace. Messages are retained on disk for a configurable period.

**Core concepts:**
- **Topic** — named stream of records (e.g., \`user-clicks\`, \`payment-events\`)
- **Partition** — topics are split into partitions for parallelism
- **Offset** — position of a message in a partition; consumers track their own offset
- **Consumer Group** — set of consumers sharing the load of a topic

**Real-world example:** LinkedIn (where Kafka was born) processes **7 trillion messages/day** — activity feeds, notifications, metrics. Each microservice publishes events; downstream services consume independently without coupling producers to consumers.

**In Cloudera CDP:** CDF (Cloudera DataFlow) includes managed Kafka via Cloudera Streams Messaging. Flink reads from Kafka for real-time pipelines.

---

### Apache NiFi
**What it is:** A visual, flow-based data routing tool. You drag-and-drop "processors" onto a canvas — FetchHTTP, SplitJSON, RouteOnAttribute, PutHDFS — and connect them to build data pipelines **without code**.

**Real-world example:** A hospital connects 40 IoT medical devices (each with different REST APIs and JSON schemas) to a central data lake. NiFi polls each device every 30 seconds, normalises the schema, applies PII tagging, and writes to HDFS — zero custom code.

**In Cloudera CDP:** CDF = managed NiFi in the cloud. Great for heterogeneous ingestion where sources/schemas vary.

---

## NoSQL & Operational Databases

### Apache HBase
**What it is:** A NoSQL, column-family store built on top of HDFS. Inspired by Google Bigtable. Designed for **random read/write** at massive scale (billions of rows, millions of columns). Not a relational DB — no SQL joins natively.

**Data model:** Each cell addressed by (row key, column family, column qualifier, timestamp).

**Real-world example:** Meta (Facebook) uses an HBase-like system to store message read-receipts. When you open WhatsApp and see "Read 2:34 PM", it's a point-lookup by message ID — one row, one column, returned in milliseconds even across billions of messages.

**In Cloudera CDP:** COD (Cloudera Operational Database) = managed HBase + Phoenix.

---

### Apache Phoenix
**What it is:** A SQL layer that sits on top of HBase, translating standard SQL (SELECT, INSERT, CREATE TABLE) into HBase Get/Scan operations. Lets JDBC-compatible tools (BI tools, Java apps) query HBase without learning its API.

**Real-world example:** A telecom company stores 5 billion CDRs (call detail records) in HBase. Their billing team uses Phoenix + a standard SQL client to run: \`SELECT SUM(duration) FROM cdr WHERE msisdn='447700900123' AND call_date >= '2024-01-01'\` — returned in <1 second.

---

## Governance

### Apache Atlas
**What it is:** A metadata management and data governance framework. Atlas automatically tracks:
- **What data exists** (catalogues tables, columns, files)
- **Where it came from** (lineage — which ETL job created this table, from which sources)
- **What it means** (classifications/tags — PII, PCI, GDPR)

**Real-world example:** A GDPR audit asks: "Where does the email column in our \`marketing.customers\` table come from?" Atlas shows a lineage graph: \`raw_events (Kafka) → NiFi flow → landing_zone.raw_users (HDFS) → Spark ETL job → marketing.customers\`. The full data trail in one click.

**In Cloudera CDP:** Atlas powers Cloudera Data Catalog and SDX governance.

---

### Apache Ranger
**What it is:** Centralised security framework for authorisation across the entire Hadoop ecosystem. You define **policies** — who can do what to which data. Supports Hive, HDFS, HBase, Kafka, Impala, Atlas, and more.

**Features:**
- Resource-based policies: "Group \`analysts\` can SELECT on \`sales.*\` but not \`sales.salary\`"
- Tag-based policies: "Any column tagged \`PII\` → mask for all non-admin users"
- Row-level filtering: "EMEA analysts only see rows where \`region = 'EMEA'\`"
- Full audit log of every access attempt

**Real-world example:** A healthcare org stores patient records in Hive. Ranger masks the SSN column (shows \`***-**-6789\`) for all users except the compliance team, and blocks any SELECT on the diagnosis table for offshore contractors — all via UI policies, no code changes to Hive.

---

## Orchestration

### Apache Airflow
**What it is:** A workflow orchestration platform. You write pipelines as **DAGs** (Directed Acyclic Graphs) in Python. Airflow schedules, executes, retries, and monitors each step.

**Real-world example:** An e-commerce company runs a daily ETL pipeline: (1) extract sales from MySQL → (2) upload to S3 → (3) run Spark job → (4) load to Hive → (5) trigger Tableau refresh. Each step is an Airflow task. If step 3 fails, Airflow retries 3× and pages the on-call engineer.

**In Cloudera CDP:** CDE bundles Airflow natively — each CDE virtual cluster gets an Airflow instance.

---

## Open Table Formats

### Apache Iceberg
**What it is:** An open table format for huge analytic tables stored in object storage (S3, ADLS, GCS). Solves major pain points of raw Parquet/ORC files:
- **ACID transactions** — concurrent writers without corruption
- **Schema evolution** — add/rename/drop columns safely
- **Partition evolution** — change how data is partitioned without rewriting
- **Time travel** — query data as it looked at any past snapshot

**Real-world example:** An airline's pricing team runs concurrent Spark jobs that update fare tables. Before Iceberg, concurrent writes caused corrupt data. With Iceberg, each job gets snapshot isolation — like database transactions, but on S3 files.

**In Cloudera CDP:** Iceberg is the default table format for CDW and CDE workloads. Replaces Hive tables for new pipelines.

---

## Quick Reference Table

| Apache Project | Category | One-line job | When you'd pick it |
|---|---|---|---|
| **Hadoop/HDFS** | Storage | Distributed file system | Cheap, reliable petabyte storage |
| **YARN** | Resource Mgmt | Cluster scheduler | Share cluster across many apps |
| **Spark** | Compute | Fast in-memory processing | ETL, ML, batch + micro-batch streaming |
| **Flink** | Compute | True stream processing | Real-time, low-latency, exactly-once |
| **Hive** | SQL | Batch SQL on HDFS | Overnight ETL, complex transformations |
| **Impala** | SQL | Interactive SQL on HDFS | BI dashboards, ad-hoc analyst queries |
| **Kafka** | Messaging | Event streaming bus | Decouple services, high-throughput events |
| **NiFi** | Ingestion | Visual data flows | Connecting diverse sources, no-code pipelines |
| **HBase** | NoSQL DB | Random read/write at scale | Operational lookups, time-series, messaging |
| **Phoenix** | SQL on HBase | SQL layer over HBase | JDBC access to HBase data |
| **Atlas** | Governance | Metadata + lineage | GDPR audits, data cataloguing |
| **Ranger** | Security | Centralised authorisation | Fine-grained access control, masking |
| **Airflow** | Orchestration | Workflow scheduling | Multi-step pipelines with retries |
| **Iceberg** | Table Format | ACID tables on object storage | Concurrent writes, schema evolution, time travel |
| **ZooKeeper** | Coordination | Distributed config & locks | Leader election, service coordination |`,
    codeBlocks: [
      {
        title: "Spark DataFrame — word count (replaces MapReduce)",
        language: "python",
        code: `from pyspark.sql import SparkSession
from pyspark.sql.functions import explode, split, col, count

spark = SparkSession.builder.appName("WordCount").getOrCreate()

# Read text file from HDFS
df = spark.read.text("hdfs:///data/books/*.txt")

# Explode each line into individual words, count occurrences
word_counts = (
    df.select(explode(split(col("value"), "\\\\s+")).alias("word"))
      .groupBy("word")
      .agg(count("*").alias("count"))
      .orderBy(col("count").desc())
)

word_counts.show(20)
# Write result back to HDFS as Parquet
word_counts.write.mode("overwrite").parquet("hdfs:///output/word_counts")`,
      },
      {
        title: "Kafka producer & consumer (Python)",
        language: "python",
        code: `from kafka import KafkaProducer, KafkaConsumer
import json

# ── Producer: publish payment events ──────────────────────────
producer = KafkaProducer(
    bootstrap_servers=["kafka-broker:9092"],
    value_serializer=lambda v: json.dumps(v).encode("utf-8"),
)

producer.send(
    topic="payment-events",
    value={"user_id": 42, "amount": 199.99, "currency": "USD"},
)
producer.flush()
print("Event published")

# ── Consumer: fraud detection service reads events ────────────
consumer = KafkaConsumer(
    "payment-events",
    bootstrap_servers=["kafka-broker:9092"],
    group_id="fraud-detection-service",
    auto_offset_reset="earliest",
    value_deserializer=lambda m: json.loads(m.decode("utf-8")),
)

for message in consumer:
    event = message.value
    print(f"Partition {message.partition} | Offset {message.offset}")
    print(f"Processing payment: user={event['user_id']}, amount={event['amount']}")`,
      },
      {
        title: "Airflow DAG — daily ETL pipeline",
        language: "python",
        code: `from datetime import datetime, timedelta
from airflow import DAG
from airflow.operators.bash import BashOperator
from airflow.providers.apache.spark.operators.spark_submit import SparkSubmitOperator

default_args = {
    "owner": "data-team",
    "retries": 3,
    "retry_delay": timedelta(minutes=5),
    "email_on_failure": True,
    "email": ["data-alerts@company.com"],
}

with DAG(
    dag_id="daily_sales_etl",
    default_args=default_args,
    start_date=datetime(2024, 1, 1),
    schedule_interval="0 2 * * *",
    catchup=False,
) as dag:

    extract = BashOperator(
        task_id="extract_from_mysql",
        bash_command="python /scripts/extract_sales.py --date {{ ds }}",
    )

    transform = SparkSubmitOperator(
        task_id="spark_transform",
        application="/jobs/transform_sales.py",
        application_args=["--date", "{{ ds }}"],
        conn_id="spark_default",
    )

    load = BashOperator(
        task_id="load_to_hive",
        bash_command="beeline -u jdbc:hive2://hiveserver:10000 -f /sql/load_sales.sql",
    )

    extract >> transform >> load`,
      },
      {
        title: "HBase / Phoenix — create table and query",
        language: "sql",
        code: `-- Phoenix SQL (runs on top of HBase)
CREATE TABLE IF NOT EXISTS user_sessions (
    user_id     BIGINT        NOT NULL,
    session_ts  TIMESTAMP     NOT NULL,
    page_url    VARCHAR(512),
    duration_s  INTEGER,
    device_type VARCHAR(20),
    CONSTRAINT pk PRIMARY KEY (user_id, session_ts)
)
SALT_BUCKETS = 16;   -- distribute rows across 16 HBase regions to avoid hotspots

-- Upsert a row (HBase has no UPDATE — always upsert)
UPSERT INTO user_sessions VALUES (
    1001,
    CURRENT_TIME(),
    '/products/shoes',
    45,
    'mobile'
);

-- Point lookup — returns in milliseconds even for billions of rows
SELECT page_url, duration_s
FROM   user_sessions
WHERE  user_id = 1001
AND    session_ts BETWEEN TIMESTAMP '2024-06-01 00:00:00'
                      AND TIMESTAMP '2024-06-30 23:59:59';`,
      },
    ],
    interviewTips: [
      "Hive vs Impala: Hive = batch ETL (hours, disk-spill OK); Impala = interactive BI (sub-second, in-memory) — interviewers love this distinction",
      "Spark replaced MapReduce because it keeps data in memory across stages — 10–100× faster for iterative algorithms (ML, graph)",
      "Kafka's killer feature: producers and consumers are completely decoupled — a downstream service can be added without touching the producer",
      "Flink vs Spark Streaming: Flink = true event-at-a-time (<10ms); Spark = micro-batch (~100ms–1s) — use Flink for fraud detection, Spark for less latency-sensitive pipelines",
      "Atlas = WHAT data is + WHERE it came from (lineage); Ranger = WHO can access WHAT (authorization) — they work together in SDX",
      "Iceberg solves the 'small files' and 'concurrent write' problems of raw Parquet on S3 — it adds ACID semantics to object storage",
      "ZooKeeper is the glue that holds distributed systems together — Kafka uses it for broker election, HBase for region server coordination",
    ],
  },
];
