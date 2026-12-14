/**
 * The Home "chaos to order" scene: a wall of messy spreadsheet cells resolves, as the page scrolls,
 * into a pipeline: source, validate, warehouse, report, and the team that runs it. The cell labels
 * are invented; no real file, client or column name appears here.
 */
export type ChaosStage = { id: string; name: string; line: string; proof: string }

export const chaosScene = {
  eyebrow: 'Chaos to order',
  title: 'Row 1183. #REF!. Sheet7_v3.',
  mess: [
    'Sheet7_v3', '#REF!', 'Copy of final (2)', 'row 1183', '=VLOOKUP(…)', 'duplicate?',
    'N/A', '#VALUE!', 'final_FINAL.xlsx', 'merged cells', '0', 'see tab 4',
    'export (7).csv', '#N/A', 'TODO fix', 'hidden col D', '12/31/2019', 'v3_old',
    '#DIV/0!', 'paste values', 'which week?', 'macro disabled', 'Sheet1', 'typo in header',
  ],
  stages: [
    { id: 'source', name: 'Messy source', line: 'Exports, spreadsheets and macros nobody dares touch.', proof: '8+ years inside them' },
    { id: 'validate', name: 'Validate', line: 'Rules and tests catch the problem before it ships.', proof: '801 automated tests across five tools' },
    { id: 'warehouse', name: 'Warehouse', line: 'One queryable home in BigQuery instead of a folder of exports.', proof: 'Pipelines replace spreadsheet backends' },
    { id: 'report', name: 'Report', line: 'Scheduled reports, dashboards and alerts that arrive on their own.', proof: '38-workbook weekly cycle, no bad uploads' },
    { id: 'team', name: 'Team', line: 'Documented, so a team can run it.', proof: 'Tested, written up and handed to an assistant to run' },
  ] satisfies ChaosStage[],
  closing: 'I turn that into this. Then I teach a team to run it.',
}
