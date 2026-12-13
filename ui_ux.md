# HP ForecourtIQ — UI/UX and Design System Specification

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Document | UI/UX and Design System Specification |
| Version | 2.0 |
| Design Direction | Professional Enterprise Analytical Software |
| Frontend Framework | React and TypeScript |
| Styling Framework | Tailwind CSS |
| Component System | shadcn/ui |
| Visualization Library | Recharts |
| Icon Library | Lucide React |
| Primary Theme | Deep Navy and Professional Blue |
| Status | Proposed Implementation Specification |

---

# 1. Document Purpose

This document establishes the complete visual identity, user experience, interaction architecture and frontend presentation standards for HP ForecourtIQ.

The development agent must use this specification when implementing:

- Application shell.
- Navigation.
- Design system.
- Page layouts.
- Reusable components.
- Analytical dashboards.
- Data tables.
- Charts.
- User input forms.
- Application states.
- Responsive layouts.
- Accessibility.
- User-facing analytical workflows.
- Interface verification.

The user interface must accurately represent actual application state and analytical results.

Professional visual presentation must reflect genuine implemented functionality.

---

# 2. User Experience Objectives

## UX-OBJ-001 — Professional Product Identity

Create a recognizable and consistent enterprise analytical software identity.

## UX-OBJ-002 — Workflow Clarity

Enable users to understand their current analytical stage and the next available action.

## UX-OBJ-003 — Analytical Readability

Present complex analytical information through understandable charts, tables and structured summaries.

## UX-OBJ-004 — Functional Interaction

Ensure every exposed application control performs its documented responsibility.

## UX-OBJ-005 — Transparency

Make relevant data provenance, assumptions, uncertainty and limitations accessible.

## UX-OBJ-006 — Consistency

Maintain consistent navigation, spacing, typography, terminology and component behaviour.

## UX-OBJ-007 — Accessibility

Provide keyboard-accessible interactions, readable contrast and understandable feedback.

## UX-OBJ-008 — Responsive Behaviour

Maintain usable application workflows across supported desktop, laptop, tablet and mobile viewports.

## UX-OBJ-009 — Decision Confidence

Help users understand the evidence behind analytical outcomes without implying unwarranted certainty.

## UX-OBJ-010 — Maintainability

Build reusable presentation components rather than independently styling every page.

---

# 3. Design Philosophy

HP ForecourtIQ should resemble a mature analytical business application.

The visual experience should emphasize:

- Information hierarchy.
- Structured analytical workflows.
- Professional typography.
- Consistent visual language.
- High-quality data visualization.
- Meaningful interaction.
- Clear application states.
- Appropriate information density.

Avoid:

- Excessive gradients.
- Neon effects.
- Excessive glassmorphism.
- Decorative animations unrelated to functionality.
- Oversized marketing headings inside application pages.
- Unnecessary illustrations.
- Excessively rounded components.
- Randomly selected colours.
- Inconsistent iconography.
- Fictional live activity indicators.
- Hardcoded dashboard metrics.
- Non-functional controls.
- Unsupported commercial claims.

The application should communicate intelligence through its analytical capabilities rather than superficial visual effects.

---

# 4. Product Branding

## 4.1 Product Name

HP ForecourtIQ

## 4.2 Full Product Descriptor

Intelligent Retail Operations Digital Twin

## 4.3 Tagline

Predict. Simulate. Optimize.

## 4.4 Branding Usage

The application identity may appear in:

- Sidebar header.
- Browser page title.
- Application information page.
- Supported analytical exports.
- Application initialization state.

Avoid repeating the tagline on every analytical page.

## 4.5 Organizational Branding Boundary

HP ForecourtIQ is developed in the context of HPCL's Retail Open Innovation problem domain.

Official HPCL branding assets must only be used when appropriately authorized.

Do not recreate official branding in a manner that falsely implies the application is an approved or deployed HPCL enterprise system.

A professional typographic ForecourtIQ identity is sufficient for the initial application.

---

# 5. Design Token Architecture

Maintain centralized design tokens.

Do not scatter arbitrary colour codes, spacing values or typography definitions across unrelated application components.

Design tokens should cover:

- Colours.
- Typography.
- Spacing.
- Borders.
- Shadows.
- Corner radii.
- Component dimensions.
- Chart colours.
- Interaction states.
- Responsive breakpoints.

Suggested implementation locations:

    frontend/src/styles/globals.css
    frontend/src/styles/tokens.css

Tailwind configuration and CSS custom properties should remain consistent.

---

# 6. Colour Palette

## 6.1 Primary Dark Theme

| Token | Hex Value | Responsibility |
|---|---|---|
| background | #0B1120 | Main application background |
| sidebar | #0E1729 | Navigation surface |
| surface | #111C30 | Primary content cards |
| surface-elevated | #17243A | Elevated content |
| surface-hover | #1C2C45 | Interactive hover surface |
| border | #2A3850 | Component boundaries |
| primary | #3B82F6 | Primary actions and selection |
| primary-hover | #2563EB | Primary action hover |
| text-primary | #F1F5F9 | Main text |
| text-secondary | #CBD5E1 | Supporting text |
| text-muted | #94A3B8 | Secondary metadata |

These are proposed visual design tokens.

Final combinations must undergo contrast verification.

## 6.2 Semantic Colours

| Token | Hex Value | Meaning |
|---|---|---|
| success | #22C55E | Verified success |
| warning | #F59E0B | Warning or limitation |
| error | #F87171 | Error or failed operation |
| information | #38BDF8 | Informational context |
| neutral | #94A3B8 | Neutral or unavailable information |

Semantic colours must be used consistently.

Do not use green to represent every scenario improvement unless the analytical interpretation supports that classification.

## 6.3 Analytical Chart Palette

| Series | Proposed Colour |
|---|---|
| Historical observations | #60A5FA |
| Forecast estimates | #22D3EE |
| Baseline scenario | #94A3B8 |
| Alternative A | #3B82F6 |
| Alternative B | #A78BFA |
| Additional supported alternative | #2DD4BF |
| Uncertainty interval | Matching series colour with reduced opacity |

Chart series should also use labels, line styles or markers where appropriate.

Information must not depend exclusively on colour.

## 6.4 Optional Light Theme

A complete light theme may be introduced only when authorized.

A theme-switching control must not be displayed before both supported themes have been implemented and verified.

The initial product may use a complete dark theme.

---

# 7. Typography System

## 7.1 Primary Font

Proposed primary typeface:

    Inter

Fallback:

    system-ui, sans-serif

Use a locally available or appropriately bundled font where practical.

The core application should not require a third-party font service to operate.

## 7.2 Typography Scale

| Role | Size | Weight |
|---|---|---|
| Application identity | 20 px | 600–700 |
| Page title | 28 px | 600 |
| Section title | 18–20 px | 600 |
| Card title | 14–16 px | 500–600 |
| Primary KPI | 28–32 px | 600–700 |
| Standard body | 14 px | 400 |
| Table content | 13–14 px | 400 |
| Supporting description | 13 px | 400 |
| Metadata | 12 px | 400–500 |
| Form labels | 14 px | 500 |

Use consistent line-height definitions.

Avoid unnecessarily small text for analytical information.

## 7.3 Numerical Typography

Use tabular numerical alignment where available for:

- Financial amounts.
- Performance indicators.
- Metric comparison tables.
- Forecast evaluation results.
- Percentages.

Numerical columns should generally be right-aligned.

---

# 8. Spacing System

Use a consistent spacing scale based on four-pixel increments.

| Token | Value |
|---|---|
| space-1 | 4 px |
| space-2 | 8 px |
| space-3 | 12 px |
| space-4 | 16 px |
| space-5 | 20 px |
| space-6 | 24 px |
| space-8 | 32 px |
| space-10 | 40 px |
| space-12 | 48 px |

Typical page padding:

- Desktop: 24–32 px.
- Laptop: 24 px.
- Tablet: 16–20 px.
- Mobile: 16 px.

Maintain consistent spacing between cards and sections.

Do not create excessive empty areas that reduce analytical visibility.

---

# 9. Component Geometry

## Corner Radii

| Component | Radius |
|---|---|
| Buttons | 6–8 px |
| Inputs | 6–8 px |
| Standard cards | 10–12 px |
| Dialogs | 12 px |
| Status indicators | Appropriate compact radius |

## Borders

Use subtle one-pixel borders for analytical cards and tables.

Borders should help distinguish surfaces without producing excessive visual noise.

## Shadows

Use restrained shadows for dialogs, overlays and elevated interactive elements.

Standard analytical cards should primarily rely on surface contrast and borders.

---

# 10. Iconography

Use Lucide React consistently.

Recommended icons:

| Application Area | Icon |
|---|---|
| Overview | LayoutDashboard |
| Data Studio | Database |
| Demand Intelligence | ChartNoAxesCombined |
| Simulation Lab | FlaskConical |
| Scenario Comparison | GitCompareArrows |
| Decision Intelligence | BrainCircuit |
| RevenueGuard | IndianRupee |
| NetworkFlow | Network |
| Experiment History | History |
| Settings | Settings |
| Import | Upload |
| Export | Download |
| Refresh | RefreshCw |
| Information | Info |
| Warning | AlertTriangle |
| Error | CircleAlert |
| Success | CircleCheck |

Exact icon availability must be verified against the installed library version.

Do not use emoji as the primary application navigation system.

Icon-only interactive controls must have accessible names and appropriate tooltips.

---

# 11. Application Shell

## 11.1 Desktop Application Structure

The desktop application consists of:

- Persistent left sidebar.
- Top application header.
- Main scrollable content area.
- Contextual page header.
- Page-specific analytical workspace.

Proposed dimensions:

| Element | Dimension |
|---|---|
| Expanded sidebar | 248 px |
| Collapsed sidebar | 72 px |
| Top header | 64 px |
| Main content padding | 24–32 px |
| Standard control height | 40 px |

Dimensions may adapt where necessary to satisfy responsive and accessibility requirements.

## 11.2 Application Shell Behaviour

- Sidebar navigation remains consistent.
- The active page is clearly identified.
- The main content area scrolls independently where appropriate.
- The header retains relevant application context.
- Navigation changes do not unnecessarily reset supported analytical selections.
- Keyboard focus is managed appropriately during navigation.

---

# 12. Sidebar Navigation

The sidebar shall organize implemented modules into logical sections.

## Workspace

- Overview.
- Data Studio.
- Demand Intelligence.
- Simulation Lab.
- Scenario Comparison.
- Decision Intelligence.

## Business Intelligence

- RevenueGuard.
- NetworkFlow.

## Management

- Experiment History.
- Settings.

Optional modules must remain omitted until implemented and authorized.

## Sidebar Header

Display:

- ForecourtIQ product identity.
- Compact product descriptor where space permits.
- Sidebar collapse control when implemented.

## Sidebar Footer

May display:

- Actual application version.
- Actual local service status.

Do not display fictional user profiles, organization affiliations or enterprise connection indicators.

## Active Navigation State

Use:

- Subtle selected background.
- Primary accent.
- Clear text and icon contrast.
- Accessible active-route semantics.

---

# 13. Top Header Specification

The top header may contain:

- Breadcrumb navigation.
- Current page title where appropriate.
- Selected dataset context.
- Actual application connectivity status.
- Supported contextual actions.

The header should not contain decorative controls without functionality.

## Dataset Context

When a dataset is selected, display its identifiable name and source classification.

When no dataset is selected, provide a clear unselected state.

## Application Connectivity

Display actual connection status only if an implemented health service supports it.

Supported presentation may include:

- Connected.
- Connection unavailable.
- Checking connection.

Do not display Live, Online or Connected unless those labels accurately reflect actual application state.

---

# 14. Page Header Component

Each primary application page should use a shared PageHeader component.

The component may contain:

- Page title.
- Concise page description.
- Relevant dataset or experiment context.
- Primary action.
- Secondary actions.

Example structure:

    Demand Intelligence
    Analyse historical demand and evaluate forecasting methods.

    Selected dataset: Aggregate Sequence A
    Source: Synthetic

    [Generate Forecast]

The actual page context and actions must come from implemented application state.

Avoid using oversized headings that consume unnecessary workspace area.

---

# 15. Shared Component Inventory

| Component | Responsibility |
|---|---|
| AppShell | Shared application structure |
| Sidebar | Primary navigation |
| TopHeader | Application context |
| PageHeader | Page identity and actions |
| MetricCard | Calculated analytical indicator |
| DataSourceBadge | Source classification |
| StatusIndicator | Actual record or operation status |
| ChartContainer | Consistent analytical chart presentation |
| DataTable | Structured record display |
| EmptyState | Missing-data guidance |
| LoadingState | Pending operation presentation |
| ErrorState | Failure and recovery guidance |
| ValidationSummary | Structured input validation feedback |
| AssumptionPanel | Analytical assumption disclosure |
| EvidencePanel | Recommendation evidence |
| ComparisonTable | Compatible analytical comparisons |
| UncertaintyPanel | Statistical uncertainty presentation |
| ConfirmationDialog | Appropriate action confirmation |
| FormField | Consistent input structure |
| PaginationControls | Bounded record navigation |

Create reusable components only where justified by actual requirements.

---

# 16. Metric Card Specification

Metric cards present individual calculated analytical values.

## Required Elements

- Metric label.
- Calculated value or appropriate unavailable state.
- Measurement unit.
- Relevant analytical context.

## Optional Elements

- Actual comparative difference.
- Source classification.
- Definition tooltip.
- Historical comparison where available.
- Relevant limitation.

## Behaviour Rules

- Values must originate from actual analytical records.
- Missing values display as unavailable.
- Numerical zero remains a valid value.
- Positive or negative changes must follow the metric interpretation.
- Comparison indicators require a valid reference value.

Do not insert fictional sparklines or arbitrary percentage changes.

---

# 17. Status and Provenance Components

## Data Source Labels

Supported labels:

- Synthetic data.
- Approved aggregate data.
- Forecast estimate.
- Fictional experiment result.
- Illustrative financial estimate.

Labels must correspond to actual record metadata.

## Execution Status Labels

- Configured.
- Running.
- Completed.
- Failed.

## Decision Outcome Labels

- Alternative preferred.
- Baseline preferred.
- Inconclusive.
- No feasible scenario.

Do not communicate every completed analytical operation as a positive business outcome.

A completed experiment can produce an unfavourable or inconclusive result.

---

# 18. Screen Specification — Overview

**Screen ID:** UI-OVR-001

**Route:** /

**Priority:** P0

**Purpose:** Provide a consolidated view of the analytical workspace.

## 18.1 Page Header

Title:

    Overview

Description:

    Review your analytical workspace, available data and recent experiments.

Primary action:

    Open Data Studio

The action must navigate to the actual Data Studio page.

## 18.2 Workspace Summary

Display actual information such as:

- Available dataset count.
- Completed forecast count.
- Completed experiment count.
- Available recommendation count.

Do not display these as retail business KPIs.

They describe application records.

## 18.3 Active Analytical Context

Display:

- Selected dataset.
- Dataset source classification.
- Data coverage.
- Validation status.
- Most recent compatible analytical record where available.

## 18.4 Recent Analytical Activity

Present actual recent forecast, experiment and recommendation records.

Each item must identify its type, status and associated dataset.

Selecting a record must navigate to its implemented detail view.

## 18.5 Workflow Entry Points

Provide appropriate actions for:

- Data inspection.
- Forecast generation.
- Experiment review.
- Recommendation review.

Actions with missing prerequisites must communicate the relevant dependency.

## 18.6 Empty State

When no dataset exists:

- Explain the requirement for aggregate data.
- Provide a working Data Studio action.
- Suppress unavailable analytical summaries.

## 18.7 Acceptance Criteria

- Workspace counts match persisted records.
- Current context is accurate.
- Recent activity originates from actual application records.
- Navigation actions work.
- No fabricated analytical results appear.

---

# 19. Screen Specification — Data Studio

**Screen ID:** UI-DAT-001

**Route:** /data-studio

**Priority:** P0

**Purpose:** Manage and inspect validated aggregate datasets.

## 19.1 Page Header

Title:

    Data Studio

Description:

    Import, validate and manage aggregate analytical datasets.

Primary actions:

- Import Dataset.
- Generate Dataset.

Both actions must invoke implemented application workflows.

## 19.2 Dataset Catalogue

Display a searchable or paginated catalogue where supported.

Suggested columns:

- Dataset name.
- Source classification.
- Latest version.
- Frequency.
- Record count.
- Validation status.
- Created date.

Selecting a dataset opens its details.

## 19.3 Import Dataset Dialog

Required controls:

- Dataset name.
- CSV file selection.
- Source classification.
- Schema version.
- Analytical frequency.
- Optional description.

Display supported schema and import restrictions.

The import form must not request confidential or identifying information.

## 19.4 Import Validation Feedback

Display actual:

- Validation status.
- Examined record count.
- Error count.
- Warning count.
- Relevant issue details.
- Suggested correction where available.

Do not display successful import feedback before persistence completes.

## 19.5 Dataset Detail Workspace

Suggested tabs:

- Summary.
- Data Preview.
- Data Quality.
- Metadata.

Only implemented tabs may appear.

## 19.6 Summary Section

Display supported calculated descriptive statistics.

Appropriate indicators include:

- Record count.
- Total aggregate demand.
- Mean observed count.
- Median observed count.
- Minimum observed count.
- Maximum observed count.

All values must originate from the backend.

## 19.7 Data Preview

Display approved aggregate record fields:

- Period index.
- Period start.
- Demand count.
- Optional completed count.

Provide bounded pagination.

Missing optional observations must display distinctly from zero.

## 19.8 Data Quality

Present:

- Structural validity.
- Completeness.
- Consistency.
- Uniqueness.
- Provenance.
- Analytical suitability.

Do not introduce arbitrary data quality percentages.

## 19.9 Dataset Generation

Allow users to select supported fictional numerical profiles.

Show generator configuration only when supported by the backend contract.

Generated datasets must display their synthetic classification.

## 19.10 Acceptance Criteria

- Import workflow functions.
- Validation issues are accurate.
- Dataset catalogue matches persisted records.
- Dataset summaries are calculated.
- Pagination works.
- Provenance remains visible.
- Invalid datasets cannot proceed to unsupported analysis.

---

# 20. Screen Specification — Demand Intelligence

**Screen ID:** UI-FCT-001

**Route:** /demand-intelligence

**Priority:** P0

**Purpose:** Review historical aggregate demand and evaluate supported forecasting methods.

## 20.1 Page Header

Title:

    Demand Intelligence

Description:

    Analyse historical demand and generate evaluated forecasts.

## 20.2 Dataset Context

Display:

- Selected dataset.
- Source classification.
- Frequency.
- Coverage.
- Forecasting suitability.

If no compatible dataset exists, provide navigation to Data Studio.

## 20.3 Historical Demand Chart

Use a line chart.

Required features:

- Chronologically ordered observations.
- Meaningful axis labels.
- Appropriate units.
- Actual dataset values.
- Accessible numerical representation.

Missing historical periods must remain distinguishable.

## 20.4 Forecast Configuration

Display only implemented forecasting options.

Potential fields:

- Forecasting method.
- Supported forecast horizon.
- Supported candidate configuration.

Use the backend capability response as the authority for supported options.

## 20.5 Forecast Execution

Primary action:

    Generate Forecast

The action must invoke the actual forecasting service.

Show actual loading, success or error feedback.

## 20.6 Forecast Result Chart

Display:

- Historical observations.
- Forecast estimates.
- Clear forecast boundary.
- Supported uncertainty intervals when available.

Use distinct visual styling for observed and predicted information.

## 20.7 Forecast Evaluation

Display:

- Baseline method.
- Candidate method.
- Evaluation coverage.
- Evaluation count.
- MAE.
- RMSE where implemented.
- Selected method.
- Selection explanation.

Do not label an arbitrary percentage as forecast accuracy.

## 20.8 Forecast Assumptions

Provide a readable panel explaining:

- Methodology.
- Evaluation strategy.
- Forecast horizon.
- Data limitations.
- Source classification.

## 20.9 Acceptance Criteria

- Historical data matches the selected dataset.
- Forecast generation uses the actual backend.
- Observed and predicted values are distinguishable.
- Evaluation metrics match calculated records.
- Insufficient history is handled correctly.

---

# 21. Screen Specification — Simulation Lab

**Screen ID:** UI-SIM-001

**Route:** /simulation-lab

**Priority:** P0

**Purpose:** Configure and execute generic fictional computational experiments.

## 21.1 Model Boundary

The interface must represent an abstract analytical workspace.

It must not present a physical fuel station replica, actual equipment configuration, facility layout or safety-critical operating interface.

## 21.2 Page Header

Title:

    Simulation Lab

Description:

    Evaluate hypothetical service scenarios using reproducible computational experiments.

## 21.3 Experiment Context

Display:

- Experiment name.
- Input source.
- Source classification.
- Methodology version.
- Current configuration status.

## 21.4 Experiment Configuration

Provide validated controls for the approved fictional model contract.

The frontend must retrieve supported configuration options from the backend.

Do not invent analytical fields independently.

## 21.5 Scenario Workspace

Display:

- Baseline scenario.
- Alternative A.
- Alternative B.

Additional alternatives may appear only where supported.

Each scenario card should identify:

- Scenario name.
- Scenario role.
- Approved assumptions.
- Validation status.

The interface must not imply that an alternative is preferable before evaluation.

## 21.6 Execution Configuration

Display approved computational evaluation options and reproducibility information.

Software workload restrictions must originate from the supported backend contract.

## 21.7 Execute Experiment

Primary action:

    Run Experiment

Before execution:

- Verify required configurations.
- Identify unresolved validation issues.
- Prevent duplicate active submissions.

During execution:

- Display actual execution state.
- Use a reliable progress indicator if available.
- Otherwise use an indeterminate indicator.

## 21.8 Completed Experiment

Display:

- Execution status.
- Actual completed evaluation count.
- Relevant execution metadata.
- Calculated result availability.
- Navigation to Scenario Comparison.

Do not display predetermined favourable metrics.

## 21.9 Failure State

Display meaningful execution failure information.

Provide an appropriate retry or configuration-revision action.

## 21.10 Acceptance Criteria

- Supported fictional configurations can be created.
- Invalid configurations are rejected.
- Actual backend computation occurs.
- Execution status is accurate.
- Completed results are retrievable.
- No physical equipment control interface exists.

---

# 22. Screen Specification — Scenario Comparison

**Screen ID:** UI-CMP-001

**Route:** /scenario-comparison

**Priority:** P0

**Purpose:** Compare compatible calculated analytical results.

## 22.1 Page Header

Title:

    Scenario Comparison

Description:

    Compare experimental outcomes, analytical differences and uncertainty.

## 22.2 Experiment Selector

Allow the user to select a compatible completed execution.

Display:

- Experiment name.
- Execution identifier.
- Completion status.
- Source classification.
- Methodology version.

## 22.3 Comparative Metric Summary

Present supported performance metrics for the baseline and alternatives.

Metric definitions and units must come from the approved backend registry.

## 22.4 Comparison Table

Suggested structure:

| Metric | Baseline | Alternative A | Alternative B |
|---|---|---|---|
| Supported metric | Calculated value | Calculated value | Calculated value |
| Additional metric | Calculated value | Calculated value | Calculated value |

The production interface must populate these cells using actual analytical records.

Include availability indicators when required.

## 22.5 Comparison Visualizations

Use suitable grouped bar charts or other supported analytical visualizations.

Requirements:

- Comparable units.
- Consistent scenario colours.
- Clear scenario labels.
- Accurate chart values.
- Accessible numerical representation.

## 22.6 Difference Presentation

Show calculated absolute and relative differences where defined.

Do not describe every positive difference as an improvement.

Metric interpretation must follow the approved analytical definition.

## 22.7 Uncertainty Panel

Display actual supported uncertainty information.

Include:

- Method.
- Relevant sample count.
- Calculated interval where available.
- Interpretation.
- Model limitations.

## 22.8 Scenario Assumptions

Allow users to inspect differences between approved fictional scenario assumptions.

## 22.9 Decision Workflow Entry

Primary action:

    Evaluate Decision

The action must open the implemented decision evaluation workflow with the correct experiment context.

## 22.10 Acceptance Criteria

- Compared records belong to the selected execution.
- All displayed values match calculated records.
- Incompatible metrics are not silently compared.
- Undefined percentages remain unavailable.
- Uncertainty is communicated accurately.
- The page does not fabricate a preferred scenario.

---

# 23. Screen Specification — Decision Intelligence

**Screen ID:** UI-DEC-001

**Route:** /decision-intelligence

**Priority:** P0

**Purpose:** Present evidence-based advisory decisions and explanations.

## 23.1 Page Header

Title:

    Decision Intelligence

Description:

    Evaluate comparative evidence and understand supported analytical decisions.

## 23.2 Experiment Context

Display the completed fictional experiment associated with the decision evaluation.

## 23.3 Decision Configuration

Provide supported analytical objectives and generic decision constraints retrieved from the backend.

The interface must not present fictional decision constraints as official HPCL operating standards.

## 23.4 Decision Evaluation

Primary action:

    Evaluate Scenarios

Invoke the actual decision engine.

Display actual request and calculation states.

## 23.5 Decision Outcome Panel

Support distinct presentation for:

- Alternative preferred.
- Baseline preferred.
- Inconclusive.
- No feasible scenario.

A preferred scenario may be displayed only when the returned decision outcome supports it.

Do not force every outcome into a green success panel.

## 23.6 Evidence Summary

Display actual structured supporting evidence:

- Evaluated objective.
- Applicable constraints.
- Scenario eligibility.
- Relevant calculated differences.
- Available uncertainty information.
- Supporting analytical references.

## 23.7 Explanation Panel

Present the structured recommendation explanation using readable sections.

Suggested headings:

- Decision outcome.
- Why this outcome was produced.
- Supporting evidence.
- Important assumptions.
- Limitations.

## 23.8 Advisory Boundary

Provide an accurate statement explaining that the result concerns a fictional analytical comparison and requires independent validation before any real-world interpretation.

Do not provide an Apply to Outlet or Execute Intervention action.

## 23.9 Acceptance Criteria

- All four decision outcomes render correctly.
- The explanation matches structured evidence.
- Inconclusive outcomes do not display a preferred scenario.
- Unavailable evidence is handled correctly.
- Decisions remain advisory.

---

# 24. Screen Specification — RevenueGuard

**Screen ID:** UI-REV-001

**Route:** /revenueguard

**Priority:** P1

**Purpose:** Calculate illustrative business opportunity differences.

## 24.1 Page Header

Title:

    RevenueGuard

Description:

    Estimate illustrative business differences using analytical results and explicit economic assumptions.

## 24.2 Analytical Source Selector

Allow selection of a compatible completed fictional experiment.

Show relevant originating analytical records.

## 24.3 Economic Assumption Form

Display only supported financial assumption fields.

Each field must communicate:

- Meaning.
- Currency.
- Measurement unit.
- Validation requirements.

Do not prepopulate unverified official HPCL values.

## 24.4 Calculate Opportunity

Primary action:

    Calculate Business Difference

Invoke the actual backend financial calculation.

## 24.5 Financial Result Panel

Display:

- Calculated illustrative amount.
- Currency.
- Financial classification.
- Originating analytical difference.
- Supplied assumptions.

Positive, negative and zero results must be displayed accurately.

## 24.6 Calculation Breakdown

Provide an understandable explanation of the actual calculation.

Do not introduce unsupported annualized estimates.

## 24.7 Financial Limitations

Clearly state that the result is an illustrative estimate and does not represent realized savings or verified financial performance.

## 24.8 Acceptance Criteria

- Economic assumptions are validated.
- Actual calculations are performed.
- Missing assumptions prevent unsupported monetary output.
- Financial terminology is accurate.
- Historical calculations retain their originating assumptions.

---

# 25. Screen Specification — NetworkFlow

**Screen ID:** UI-NET-001

**Route:** /networkflow

**Priority:** P2

**Purpose:** Compare compatible anonymous aggregate analytical summaries.

## 25.1 Page Header

Title:

    NetworkFlow

Description:

    Review comparable aggregate analytical indicators across anonymous entities.

## 25.2 Entity Selection

Display supported anonymous analytical entities.

Do not display actual station locations or sensitive facility information.

## 25.3 Compatibility Information

Display:

- Analytical coverage.
- Source classification.
- Metric definitions.
- Compatibility status.

## 25.4 Benchmarking Workspace

Use:

- Comparative summary cards.
- Data tables.
- Suitable aggregate comparison charts.

Only actual compatible analytical records may be displayed.

## 25.5 Excluded Visualizations

Do not implement:

- Live facility maps.
- Physical infrastructure maps.
- Site vulnerability heatmaps.
- Detailed routing.
- Real-world operational coordination interfaces.

## 25.6 Acceptance Criteria

- Anonymous records are compared accurately.
- Incompatible records are identified.
- Provenance remains visible.
- No fabricated rankings are produced.

---

# 26. Screen Specification — Experiment History

**Screen ID:** UI-HIS-001

**Route:** /experiments

**Priority:** P1

**Purpose:** Review persisted analytical work.

## 26.1 Page Header

Title:

    Experiment History

Description:

    Review previous analytical experiments and their supporting records.

## 26.2 Experiment Table

Suggested columns:

- Experiment name.
- Associated dataset.
- Source classification.
- Status.
- Created date.
- Completed date.
- Available actions.

## 26.3 Supported Filters

Potential filters:

- Dataset.
- Status.
- Creation period.

Only implemented filters may appear.

## 26.4 Experiment Detail

Display:

- Original configuration.
- Dataset association.
- Execution attempts.
- Available calculated results.
- Relevant recommendations.
- Reproducibility metadata.

## 26.5 Historical Integrity

Opening a historical experiment must not silently replace its assumptions with current defaults.

## 26.6 Acceptance Criteria

- Listed records match persisted experiments.
- Failed and completed records remain distinguishable.
- Original analytical context remains available.
- Supported actions function correctly.

---

# 27. Screen Specification — Settings

**Screen ID:** UI-SET-001

**Route:** /settings

**Priority:** P2

**Purpose:** Manage implemented application preferences.

Potential sections:

- Appearance.
- Presentation preferences.
- Application information.
- Supported local configuration.

Only implemented settings may appear.

Do not include cosmetic account management, password changes, subscription controls or enterprise integrations without corresponding application functionality.

Changing presentation settings must not modify historical analytical calculations.

---

# 28. Chart Design Standards

## CHART-001 — Data Integrity

Every chart must represent actual calculated or accepted information.

## CHART-002 — Measurement Units

Relevant units must be visible.

## CHART-003 — Axis Clarity

Axes must use understandable labels and appropriate scaling.

## CHART-004 — Missing Values

Missing observations must not be replaced with fictional values.

## CHART-005 — Series Consistency

The same scenario or analytical series should retain its colour across related charts.

## CHART-006 — Tooltip Accuracy

Tooltips must display actual source values.

## CHART-007 — Uncertainty

Uncertainty bands must originate from implemented statistical calculations.

## CHART-008 — Accessibility

Important chart information must remain available through suitable alternative representations.

## CHART-009 — Responsible Scaling

Avoid misleading visual comparisons caused by inappropriate axis choices.

## CHART-010 — Rendering Efficiency

Chart rendering must comply with supported application workload requirements.

---

# 29. Data Table Design Standards

Data tables should provide:

- Understandable column headers.
- Consistent row spacing.
- Appropriate alignment.
- Bounded pagination.
- Supported sorting where available.
- Supported filtering where available.
- Meaningful empty states.
- Accessible keyboard interactions.

Numerical columns should generally be right-aligned.

Use consistent formatting for dates, counts, percentages and monetary values.

Do not implement non-functional sort indicators or filter controls.

On narrow screens, tables may use controlled horizontal scrolling.

---

# 30. Form and Input Standards

All forms must provide:

- Visible field labels.
- Meaningful placeholder text where appropriate.
- Required-field indication.
- Validation feedback.
- Appropriate input types.
- Understandable submission actions.

## Validation Behaviour

- Display field-level errors near the affected input.
- Display operation-level errors where appropriate.
- Preserve recoverable form values after failure.
- Prevent unsupported submission.
- Do not rely exclusively on frontend validation.

## Numeric Input Behaviour

- Preserve valid zero values.
- Reject unsupported numeric representations.
- Display measurement units.
- Apply approved numeric restrictions.

Do not use arbitrary sliders for analytical fields without an appropriate supported numerical contract.

---

# 31. Button Hierarchy

## Primary Button

Use for the primary supported page action.

Examples:

- Import Dataset.
- Generate Forecast.
- Run Experiment.
- Evaluate Scenarios.

## Secondary Button

Use for supporting actions.

Examples:

- View Details.
- Review Assumptions.
- Cancel.
- Back.

## Destructive Button

Use only for implemented destructive actions requiring confirmation.

Do not introduce destructive functionality without authorization.

## Disabled State

A disabled control must have an identifiable reason where appropriate.

## Loading State

During actual submission, display pending feedback and prevent unintended duplicate submission.

---

# 32. Loading State Design

Use loading states only when actual application activity is pending.

Supported patterns:

- Skeletons for initial record retrieval.
- Inline spinner for submitted operations.
- Indeterminate progress for calculations without measurable progress.
- Actual numerical progress when supported.

Do not use:

- Artificial loading delays.
- Fictional progress percentages.
- Fake analytical activity.
- Success animation before operation completion.

The loading state must resolve into an appropriate success or error state.

---

# 33. Empty State Design

An empty state must explain:

1. What information is unavailable.
2. Why it is unavailable where known.
3. What the user can do next.

Examples:

## No Dataset Selected

Select an available dataset or import supported aggregate data to begin analysis.

Action:

    Open Data Studio

## No Completed Forecast

Generate a forecast using an analytically suitable dataset.

Action:

    Configure Forecast

## No Completed Experiment

Create and complete a fictional analytical experiment before comparing results.

Action:

    Open Simulation Lab

## No Recommendation

Complete a compatible scenario comparison before evaluating a decision.

Empty states must not display fabricated metrics.

---

# 34. Error State Design

Errors must remain understandable and actionable.

## Inline Validation Error

Display near the affected field.

## Page-Level Error

Use when required page information cannot be retrieved.

## Operation Error

Use when a submitted operation fails.

## Connection Error

Use when the required backend is unavailable.

## Analytical Unavailability

Use when evidence or prerequisites are insufficient.

An inconclusive recommendation is a valid analytical outcome and must not be styled as an unexpected software crash.

Do not expose raw backend stack traces.

---

# 35. Notification System

Notifications may communicate:

- Successful import.
- Successful record creation.
- Completed analytical operation.
- Validation failure.
- Connection failure.
- Export completion where implemented.

Notifications must correspond to actual application outcomes.

Use concise messages.

Avoid excessive notifications for routine navigation.

Critical analytical limitations must remain visible in relevant page content rather than appearing only in temporary notifications.

---

# 36. Modal and Dialog Standards

Dialogs may support:

- Dataset import.
- Supported dataset generation.
- Configuration confirmation.
- Assumption inspection.
- Authorized destructive-action confirmation.

Dialogs must:

- Have a meaningful title.
- Communicate their purpose.
- Provide appropriate dismissal.
- Manage keyboard focus.
- Support keyboard interaction.
- Preserve relevant validation feedback.

Do not hide the entire analytical workflow inside unnecessarily complex modal sequences.

---

# 37. Responsive Layout System

Proposed responsive breakpoint categories:

| Category | Width |
|---|---|
| Mobile | Below 640 px |
| Tablet | 640–1023 px |
| Laptop | 1024–1279 px |
| Desktop | 1280 px and above |

Reference verification widths:

- 390 px.
- 768 px.
- 1280 px.
- 1440 px.

## Desktop

- Expanded sidebar.
- Multi-column analytical layouts.
- Full comparison tables where space permits.

## Laptop

- Compact analytical layout.
- Responsive card grids.
- Appropriate chart resizing.

## Tablet

- Collapsible navigation.
- Reduced column counts.
- Stacked analytical sections.

## Mobile

- Drawer navigation.
- Single-column layout.
- Full-width primary actions where appropriate.
- Accessible forms.
- Controlled table overflow.
- Compact analytical summaries.

Mobile layouts must not remove essential analytical evidence.

---

# 38. Accessibility Standards

Implement applicable WCAG 2.2 Level AA principles.

Requirements include:

- Semantic page structure.
- Logical heading hierarchy.
- Keyboard navigation.
- Visible focus indicators.
- Understandable accessible names.
- Appropriate text contrast.
- Non-colour-only communication.
- Accessible form validation.
- Meaningful table headers.
- Appropriate status announcements.
- Accessible chart information.
- Reduced-motion support where applicable.

Normal text should meet a contrast ratio of at least 4.5:1.

Applicable large text should meet at least 3:1.

Do not claim formal accessibility certification without an appropriate assessment.

---

# 39. Interaction and Animation Guidelines

Use restrained transitions for:

- Button hover.
- Sidebar collapse.
- Dialog opening.
- Expandable panels.
- Supported tab changes.

Proposed transition duration:

    120–200 milliseconds

Avoid animation that:

- Delays analytical workflows.
- Obscures application state.
- Reduces accessibility.
- Creates fictional activity.
- Consumes unnecessary rendering resources.

Animation must support interaction rather than distract from analytical information.

---

# 40. Number and Currency Formatting

Use consistent formatting policies.

## Counts

Display appropriate digit grouping.

## Decimal Metrics

Use the precision required by the approved metric definition.

## Percentages

Display a percentage symbol and consistent precision.

Undefined percentages must remain unavailable.

## Currency

Use the configured currency and approved monetary formatting.

RevenueGuard monetary calculations remain authoritative on the backend.

## Missing Information

Use an understandable unavailable representation such as:

    Not available

A dash may be used in compact tables when its meaning is accessible.

Do not display missing information as numerical zero.

---

# 41. Date and Time Presentation

Persistent timestamps remain in the approved UTC representation.

The frontend may display timestamps using the user's local presentation context.

Distinguish:

- Dataset coverage.
- Record creation time.
- Experiment execution time.
- Forecast periods.
- Completion timestamps.

Do not confuse generated analytical periods with current real-world activity.

Date formatting must remain consistent across pages.

---

# 42. Analytical Assumption and Evidence Presentation

Every applicable analytical result page must provide access to its supporting context.

Relevant information includes:

- Originating dataset.
- Source classification.
- Methodology version.
- Analytical configuration.
- Evaluation information.
- Relevant uncertainty.
- Important limitations.

Use expandable sections or dedicated panels where appropriate.

Do not hide all important limitations inside tooltips.

Critical interpretation boundaries must remain directly accessible.

---

# 43. Frontend Component Organization

Maintain the component architecture established in technical_implementation.md.

Proposed shared component organization:

    frontend/src/components/
    ├── ui/
    ├── layout/
    ├── charts/
    ├── tables/
    ├── forms/
    ├── feedback/
    └── analytics/

Feature-specific components belong within their respective feature modules.

Pages should compose reusable components.

Avoid large page components containing unrelated presentation, network and analytical responsibilities.

---

# 44. Frontend Data Integration Rules

The frontend must:

- Retrieve authoritative analytical information from backend services.
- Use typed API contracts.
- Preserve relevant record identifiers.
- Handle nullable values correctly.
- Respect actual operation status.
- Refresh affected records after successful mutations.
- Preserve historical context.
- Display meaningful errors.

The frontend must not independently invent:

- Forecast predictions.
- Simulation outcomes.
- Recommendation winners.
- Business opportunity estimates.
- Data quality scores.
- Confidence percentages.

Controlled frontend test fixtures may be used during testing but must not become normal application analytics.

---

# 45. UI Security and Privacy

The frontend must not display or request unnecessary sensitive information.

Requirements:

- Safe rendering of imported content.
- No unrestricted executable markup.
- No embedded secrets.
- No unnecessary personal information.
- No sensitive facility descriptions.
- Sanitized application errors.
- Accurate source classifications.

Do not display fictional enterprise authentication or official deployment indicators.

---

# 46. Interface Quality Checklist

Before approving an implemented page, verify:

1. The page has a clear purpose.
2. Navigation works.
3. Page structure follows the shared design system.
4. All visible controls perform their intended functions.
5. Data originates from appropriate application records.
6. Loading states correspond to actual activity.
7. Empty states communicate next actions.
8. Errors remain understandable.
9. Missing information remains distinguishable from zero.
10. Units are visible where required.
11. Source classifications remain visible.
12. Relevant assumptions are accessible.
13. Keyboard interaction works.
14. Text contrast is appropriate.
15. Responsive layouts remain usable.
16. No critical browser errors remain.
17. The page does not introduce unsupported claims.
18. Applicable tests pass.

---

# 47. UI/UX Verification Catalogue

## UI-TST-001 — Application Shell

Verify shared navigation and layout consistency.

## UI-TST-002 — Active Navigation

Verify the current route is correctly identified.

## UI-TST-003 — Supported Routes

Verify all enabled navigation destinations.

## UI-TST-004 — Invalid Route

Verify the not-found state.

## UI-TST-005 — Empty Workspace

Verify appropriate guidance without fabricated metrics.

## UI-TST-006 — Dataset Selection

Verify correct analytical context after selecting a dataset.

## UI-TST-007 — CSV Import Form

Verify supported input submission.

## UI-TST-008 — Import Validation

Verify actual validation error presentation.

## UI-TST-009 — Dataset Preview

Verify actual records and pagination.

## UI-TST-010 — Data Provenance

Verify visible source classification.

## UI-TST-011 — Historical Chart

Verify chart data matches accepted records.

## UI-TST-012 — Forecast Configuration

Verify supported forecasting options.

## UI-TST-013 — Forecast Execution

Verify actual backend operation and interface feedback.

## UI-TST-014 — Forecast Evaluation

Verify accurate baseline and candidate metric presentation.

## UI-TST-015 — Experiment Configuration

Verify supported fictional experiment controls.

## UI-TST-016 — Experiment Execution State

Verify actual configured, running, completed and failed states.

## UI-TST-017 — Duplicate Submission

Verify appropriate submission protection.

## UI-TST-018 — Scenario Comparison

Verify displayed values match actual analytical results.

## UI-TST-019 — Undefined Metrics

Verify correct unavailable-value presentation.

## UI-TST-020 — Uncertainty Presentation

Verify accurate statistical information.

## UI-TST-021 — Alternative Preferred Outcome

Verify correct supported outcome rendering.

## UI-TST-022 — Baseline Preferred Outcome

Verify correct reference-scenario outcome rendering.

## UI-TST-023 — Inconclusive Outcome

Verify no unsupported preferred scenario appears.

## UI-TST-024 — No Feasible Scenario Outcome

Verify appropriate advisory presentation.

## UI-TST-025 — Evidence Integrity

Verify recommendation evidence matches backend records.

## UI-TST-026 — Financial Assumption Form

Verify supported financial input validation.

## UI-TST-027 — Financial Result Display

Verify positive, negative and zero illustrative results.

## UI-TST-028 — Missing Financial Assumption

Verify unsupported monetary output is prevented.

## UI-TST-029 — Experiment History

Verify actual persisted record retrieval.

## UI-TST-030 — Historical Context

Verify original assumptions remain unchanged.

## UI-TST-031 — Backend Unavailability

Verify accurate connection failure feedback.

## UI-TST-032 — Loading Behaviour

Verify loading states correspond to actual operations.

## UI-TST-033 — Keyboard Navigation

Verify essential workflows using keyboard interaction.

## UI-TST-034 — Focus Visibility

Verify visible keyboard focus.

## UI-TST-035 — Contrast Verification

Verify applicable text and component contrast.

## UI-TST-036 — Accessible Form Labels

Verify meaningful accessible names and validation messages.

## UI-TST-037 — Desktop Layout

Verify the application at 1440 pixels.

## UI-TST-038 — Laptop Layout

Verify the application at 1280 pixels.

## UI-TST-039 — Tablet Layout

Verify the application at 768 pixels.

## UI-TST-040 — Mobile Layout

Verify the application at 390 pixels.

## UI-TST-041 — Page Overflow

Verify absence of unintended horizontal page overflow.

## UI-TST-042 — Optional Module Isolation

Verify unavailable optional modules do not interfere with core navigation.

## UI-TST-043 — Browser Error Review

Verify mandatory workflows do not produce unresolved critical browser errors.

## UI-TST-044 — Full Analytical Workflow

Verify the complete user journey using actual backend analytical services.

## UI-TST-045 — Visual Consistency

Verify consistency with the approved design system.

Detailed verification procedures belong in test_cases.md.

---

# 48. UI Evidence Requirements

Each completed frontend phase must preserve appropriate verification evidence.

Evidence may include:

- Screenshots of implemented pages.
- Browser test output.
- Responsive layout screenshots.
- Accessibility test results.
- Actual interaction verification.
- Relevant console error review.
- API integration evidence.

Screenshots alone do not establish functional correctness.

Every mandatory interaction must be verified through actual execution.

Suggested evidence location:

    quality/evidence/phase-06/

Use a consistent naming convention.

Do not fabricate screenshots or verification results.

---

# 49. UI Implementation Phase Mapping

## Phase 00 — Audit

Confirm:

- Design system direction.
- Frontend dependency compatibility.
- Browser support.
- Responsive targets.
- Accessibility requirements.
- Supported component architecture.

## Phase 01 — Foundation

Implement authorized foundational interface capabilities:

- Application initialization.
- Shared design tokens.
- Application shell.
- Navigation.
- Shared application feedback components.

## Phase 02 — Data Studio

Implement relevant dataset interfaces according to the approved phase scope.

## Phase 03 — Core Simulation

Prioritize independently verified analytical services.

Do not create unsupported physical visualization interfaces.

## Phase 04 — Forecasting

Implement approved forecasting presentation capabilities when authorized.

## Phase 05 — Decision Engine

Establish required analytical result contracts for comparative and decision interfaces.

## Phase 06 — Frontend Integration

Complete the primary user-facing analytical workflow:

- Overview.
- Data Studio.
- Demand Intelligence.
- Simulation Lab.
- Scenario Comparison.
- Decision Intelligence.

Verify all supported interactions against actual backend services.

## Phase 07 — Business Intelligence

Implement RevenueGuard and separately authorized optional interfaces.

## Phase 08 — Final Verification

Execute:

- Complete browser workflow tests.
- Responsive verification.
- Accessibility verification.
- Visual consistency review.
- Frontend regression tests.
- Optimized application build verification.

The detailed authorization order in implementation_plan.md takes precedence over this conceptual mapping.

---

# 50. Outstanding UI Decisions

The following decisions require confirmation:

- Final installed frontend dependency versions.
- Final font availability and packaging.
- Exact verified colour contrast combinations.
- Supported chart component options.
- Shared component implementation details.
- Browser compatibility scope.
- Optional light-theme implementation.
- Supported export interfaces.
- Optional module authorization.
- Exact analytical configuration form fields.

Do not treat proposed design values as verified accessibility or usability results.

---

# 51. UI/UX Completion Criteria

The user interface is accepted when:

1. The shared application shell is functional.
2. Implemented navigation destinations work.
3. The design system is consistently applied.
4. Actual analytical records populate relevant interfaces.
5. All required user workflows function.
6. Forms enforce appropriate validation.
7. Loading states represent real operations.
8. Empty states provide useful guidance.
9. Errors remain understandable.
10. Missing values remain accurately represented.
11. Analytical units and definitions are visible.
12. Data provenance remains accessible.
13. Recommendations match actual backend evidence.
14. Relevant assumptions and limitations remain accessible.
15. Responsive layouts satisfy approved requirements.
16. Applicable accessibility requirements are verified.
17. Required frontend tests pass.
18. Required browser tests pass.
19. The optimized frontend build succeeds.
20. No unresolved critical interface defects remain.

Professional presentation alone does not establish interface completion.

Actual functional integration and verification are mandatory.

---

# 52. Final Design Principle

HP ForecourtIQ must provide a coherent, recognizable and professionally functioning analytical experience.

Every application screen must have a meaningful purpose.

Every interface control must perform an implemented responsibility.

Every chart must represent actual information.

Every analytical result must communicate its context.

Every recommendation must remain understandable and transparent.

Every application state must reflect real system behaviour.

Every completed interface must be supported by verification evidence.

The product's visual quality must complement its analytical correctness and engineering reliability.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
