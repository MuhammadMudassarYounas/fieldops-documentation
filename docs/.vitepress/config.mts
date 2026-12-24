import { defineConfig } from 'vitepress';
import { withMermaid } from 'vitepress-plugin-mermaid';

// One entry per documentation section. `link` is the section's folder under /docs.
const sections = [
  { no: '01', text: 'Getting Started', link: '/getting-started/' },
  {
    no: '02',
    text: 'Business Requirements',
    link: '/business-requirements/',
    items: [{ text: 'BRD — FO360-BRD-001', link: '/business-requirements/brd' }]
  },
  {
    no: '03',
    text: 'Functional Requirements',
    link: '/functional-requirements/',
    items: [
      { text: 'General system behaviour', link: '/functional-requirements/general' },
      { text: 'Operations dashboard', link: '/functional-requirements/operations-dashboard' },
      { text: 'Customer management', link: '/functional-requirements/customers' },
      { text: 'Property management', link: '/functional-requirements/properties' },
      { text: 'Asset management', link: '/functional-requirements/assets' },
      { text: 'Maintenance requests', link: '/functional-requirements/maintenance-requests' },
      { text: 'Work orders', link: '/functional-requirements/work-orders' },
      { text: 'Technicians and assignment', link: '/functional-requirements/technicians-assignment' },
      { text: 'Preventive maintenance', link: '/functional-requirements/preventive-maintenance' },
      { text: 'SLA management', link: '/functional-requirements/sla' },
      { text: 'Vendors and expenses', link: '/functional-requirements/vendors-expenses' },
      { text: 'Reports and dashboards', link: '/functional-requirements/reports-dashboards' }
    ]
  },
  {
    no: '04',
    text: 'User Roles & Permissions',
    link: '/permissions/',
    items: [
      { text: 'Personas and permission sets', link: '/permissions/personas' },
      { text: 'Object access matrix', link: '/permissions/object-access' },
      { text: 'Field access', link: '/permissions/field-access' },
      { text: 'Record access and sharing', link: '/permissions/record-access' },
      { text: 'Action permissions', link: '/permissions/action-permissions' },
      { text: 'Access test cases', link: '/permissions/access-tests' }
    ]
  },
  {
    no: '05',
    text: 'Data Architecture',
    link: '/data-architecture/',
    items: [
      { text: 'Architecture decisions', link: '/data-architecture/decisions' },
      { text: 'Naming conventions', link: '/data-architecture/conventions' },
      { text: 'Entity relationship diagram', link: '/data-architecture/erd' },
      { text: 'Customers and properties', link: '/data-architecture/customers-properties' },
      { text: 'Assets', link: '/data-architecture/assets' },
      { text: 'Requests and SLA', link: '/data-architecture/requests-sla' },
      { text: 'Work orders and expenses', link: '/data-architecture/work-orders' },
      { text: 'Technicians', link: '/data-architecture/technicians' },
      { text: 'Preventive maintenance', link: '/data-architecture/preventive-maintenance' },
      { text: 'Vendors', link: '/data-architecture/vendors' },
      { text: 'Platform and reference lists', link: '/data-architecture/platform' }
    ]
  },
  { no: '06', text: 'Module Specifications', link: '/modules/' },
  { no: '07', text: 'Salesforce Automation', link: '/automation/' },
  { no: '08', text: 'Apex Development', link: '/apex/' },
  { no: '09', text: 'LWC Development', link: '/lwc/' },
  {
    no: '10',
    text: 'Reports & Analytics',
    link: '/reports/',
    items: [{ text: 'Operations dashboard', link: '/reports/operations-dashboard' }]
  },
  { no: '11', text: 'Integrations', link: '/integrations/' },
  {
    no: '12',
    text: 'Quality Assurance',
    link: '/quality-assurance/',
    items: [{ text: 'Traceability matrix', link: '/quality-assurance/traceability-matrix' }]
  },
  { no: '13', text: 'DevOps & Deployment', link: '/devops/' },
  { no: '14', text: 'Client Delivery', link: '/client-delivery/' }
];

// withMermaid renders ```mermaid code blocks as diagrams.
export default withMermaid(
  defineConfig({
    title: 'FieldOps 360 Docs',
    description: 'Business & technical documentation for the FieldOps 360 Salesforce platform',
    lang: 'en-US',
    // Served from https://<user>.github.io/fieldops-documentation/
    base: '/fieldops-documentation/',
    cleanUrls: true,
    lastUpdated: true,
    // Any broken internal link fails the build, and so fails the pull request check.
    ignoreDeadLinks: false,
    markdown: {
      lineNumbers: false
    },
    themeConfig: {
      siteTitle: 'FieldOps 360 Docs',
      nav: [
        { text: 'Home', link: '/' },
        { text: 'BRD', link: '/business-requirements/brd' },
        { text: 'FRS', link: '/functional-requirements/' },
        { text: 'Permissions', link: '/permissions/' },
        { text: 'Data model', link: '/data-architecture/' },
        { text: 'Module template', link: '/templates/module-template' },
        { text: 'v1.0', items: [{ text: 'Changelog', link: '/getting-started/changelog' }] }
      ],
      sidebar: [
        {
          text: 'Documentation',
          items: sections.map((s) => ({
            text: `${s.no} ${s.text}`,
            link: s.link,
            ...(s.items ? { items: s.items, collapsed: false } : {})
          }))
        },
        {
          text: 'Standards',
          items: [
            { text: 'Module template', link: '/templates/module-template' },
            { text: 'Requirement ID conventions', link: '/getting-started/requirement-ids' }
          ]
        }
      ],
      search: { provider: 'local' },
      outline: { level: [2, 3], label: 'On this page' },
      socialLinks: [{ icon: 'github', link: 'https://github.com/MuhammadMudassarYounas/fieldops-documentation' }],
      editLink: {
        pattern: 'https://github.com/MuhammadMudassarYounas/fieldops-documentation/edit/main/docs/:path',
        text: 'Suggest a change to this page'
      },
      footer: {
        message: 'FieldOps 360 — Business & Technical Documentation',
        copyright: 'Version 1.0 — Draft'
      }
    }
  })
);
