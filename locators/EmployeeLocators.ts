export const EmployeeLocators = {
  pageHeader:        { role: 'heading' as const, name: 'Employee Information' },
  employeeNameInput: { role: 'textbox' as const, name: 'Type for hints...' },
  searchButton:      { role: 'button' as const, name: 'Search' },
  addButton:         { role: 'button' as const, name: 'Add' },
  tableRows:         '.oxd-table-body .oxd-table-row',
  noRecordsFound:    '.oxd-text--span',
};
