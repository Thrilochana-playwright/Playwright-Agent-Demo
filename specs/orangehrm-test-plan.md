# OrangeHRM Test Plan

## Application Overview

This test plan covers core functionality of the OrangeHRM system, including user authentication, dashboard navigation, access to the Admin module, Job Titles management, and bulk operations for managing job titles. The application is a comprehensive Human Resource Management system with multiple modules and administrative features. Tests are designed to verify login functionality, navigation through the Admin panel, and data management operations within the Job Titles section.

## Test Scenarios

### 1. Authentication & Login

**Seed:** `tests/seed.spec.js`

#### 1.1. Login with valid credentials

**File:** `tests/auth/login-valid.spec.js`

**Steps:**
  1. Navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  2. Verify the login page is displayed with username and password fields
  3. Verify the login credentials are visible: Username: Admin, Password: admin123
  4. Enter 'Admin' in the Username field
  5. Enter 'admin123' in the Password field
  6. Click the 'Login' button
  7. Wait for page to load and redirect to dashboard

**Expected Results:**
  - Login page displays successfully with all required fields
  - Credentials placeholder text is visible on the login page
  - Username field accepts text input
  - Password field accepts text input
  - Login button is clickable
  - User is successfully authenticated and redirected to the dashboard
  - Dashboard page URL shows '/web/index.php/dashboard/index'

#### 1.2. Login with invalid username

**File:** `tests/auth/login-invalid-username.spec.js`

**Steps:**
  1. Navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  2. Enter 'InvalidUser' in the Username field
  3. Enter 'admin123' in the Password field
  4. Click the 'Login' button
  5. Observe the error message displayed

**Expected Results:**
  - Login attempt fails with invalid username
  - An error message is displayed indicating invalid credentials
  - User remains on the login page
  - Dashboard is not accessible

#### 1.3. Login with invalid password

**File:** `tests/auth/login-invalid-password.spec.js`

**Steps:**
  1. Navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  2. Enter 'Admin' in the Username field
  3. Enter 'wrongpassword' in the Password field
  4. Click the 'Login' button
  5. Observe the error message displayed

**Expected Results:**
  - Login attempt fails with incorrect password
  - An error message is displayed indicating invalid credentials
  - User remains on the login page
  - Dashboard is not accessible

#### 1.4. Login with empty fields

**File:** `tests/auth/login-empty-fields.spec.js`

**Steps:**
  1. Navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  2. Leave the Username field empty
  3. Leave the Password field empty
  4. Click the 'Login' button

**Expected Results:**
  - Validation errors are displayed for empty fields
  - Login button does not process the form
  - User remains on the login page
  - Appropriate error messages guide the user to fill in required fields

### 2. Dashboard Navigation

**Seed:** `tests/seed.spec.js`

#### 2.1. Verify dashboard page after login

**File:** `tests/dashboard/dashboard-verification.spec.js`

**Steps:**
  1. Login with valid credentials (Admin/admin123)
  2. Verify the user is on the dashboard page
  3. Verify the page title shows 'Dashboard'
  4. Verify the main navigation sidebar is visible
  5. Verify all main menu items are displayed: Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz

**Expected Results:**
  - Dashboard page loads successfully
  - Page title displays 'Dashboard'
  - Sidebar navigation is visible and accessible
  - All expected menu items are present and clickable
  - Dashboard widgets display expected sections: Time at Work, My Actions, Quick Launch, Buzz Latest Posts, etc.
  - User profile information is displayed in the top navigation

#### 2.2. Verify dashboard widgets and content

**File:** `tests/dashboard/dashboard-widgets.spec.js`

**Steps:**
  1. Login with valid credentials
  2. Navigate to the Dashboard
  3. Verify the presence of all dashboard widgets
  4. Check for Time at Work widget
  5. Check for My Actions widget
  6. Check for Quick Launch widget
  7. Check for Buzz Latest Posts widget
  8. Check for Employees on Leave Today widget
  9. Check for Employee Distribution widgets

**Expected Results:**
  - Dashboard displays all expected widgets
  - Each widget is properly formatted and accessible
  - No 404 errors or missing content indicators
  - Employee information displays correctly if applicable
  - Footer displays OrangeHRM version and copyright information

### 3. Admin Module Navigation

**Seed:** `tests/seed.spec.js`

#### 3.1. Access Admin module from dashboard

**File:** `tests/admin/admin-access.spec.js`

**Steps:**
  1. Login with valid credentials (Admin/admin123)
  2. Verify the Admin menu item is visible in the left sidebar
  3. Click on the Admin menu item
  4. Wait for the Admin page to load
  5. Verify the Admin page displays with breadcrumb 'Admin / User Management'

**Expected Results:**
  - Admin menu item is clickable and visible
  - Admin module loads successfully
  - Page redirects to System Users management page
  - Breadcrumb navigation shows 'Admin / User Management'
  - Admin module tabs are visible: User Management, Job, Organization, Qualifications, Nationalities, Corporate Branding, Configuration

#### 3.2. Verify Admin topbar menu tabs

**File:** `tests/admin/admin-topbar-tabs.spec.js`

**Steps:**
  1. Navigate to Admin module
  2. Verify the following tabs are visible in the topbar menu:
  3.   - User Management
  4.   - Job (with dropdown)
  5.   - Organization (with dropdown)
  6.   - Qualifications (with dropdown)
  7.   - Nationalities
  8.   - Corporate Branding
  9.   - Configuration (with dropdown)
  10. Verify each tab is clickable

**Expected Results:**
  - All admin topbar tabs are visible and properly positioned
  - Each tab has appropriate hover states
  - Dropdown indicators are visible for multi-option tabs
  - No tabs are disabled or hidden

### 4. Job Titles Management

**Seed:** `tests/seed.spec.js`

#### 4.1. Access Job Titles from Admin module

**File:** `tests/admin/job-titles-access.spec.js`

**Steps:**
  1. Login with valid credentials (Admin/admin123)
  2. Navigate to Admin module
  3. Click on the 'Job' dropdown menu in the topbar
  4. Verify the Job dropdown menu displays with options:
  5.   - Job Titles
  6.   - Pay Grades
  7.   - Employment Status
  8.   - Job Categories
  9.   - Work Shifts
  10. Click on 'Job Titles' option
  11. Wait for the Job Titles page to load

**Expected Results:**
  - Job dropdown menu opens successfully
  - All job-related options are visible in the dropdown
  - Job Titles option is clickable
  - User is redirected to Job Titles list page
  - Page URL shows '/web/index.php/admin/viewJobTitleList'
  - Page title displays 'Job Titles'
  - Job Titles table is displayed with records

#### 4.2. Verify Job Titles table structure

**File:** `tests/admin/job-titles-table.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. Verify the table displays all columns:
  3.   - Checkbox column (for bulk selection)
  4.   - Job Titles column
  5.   - Job Description column
  6.   - Actions column
  7. Verify the table header is properly formatted
  8. Count the number of records displayed
  9. Verify pagination controls if applicable
  10. Verify the 'Add' button is visible to create new job titles

**Expected Results:**
  - Table is properly formatted with all expected columns
  - Checkbox column allows selection
  - Column headers are clear and properly aligned
  - Records are displayed in a readable format
  - Page shows 'Records Found' message indicating total count
  - Add button is visible and accessible

#### 4.3. View Job Titles list

**File:** `tests/admin/job-titles-list.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. Observe the list of job titles displayed
  3. Verify the following job titles are present (or similar):
  4.   - Account Assistant
  5.   - Automation Tester
  6.   - Chief Executive Officer
  7.   - Chief Financial Officer
  8.   - Chief Technical Officer
  9.   - HR Manager
  10.   - IT Manager
  11.   - Sales Representative
  12.   - Software Engineer
  13. Verify each row displays the job title name
  14. Verify each row has action buttons (Edit and Delete)

**Expected Results:**
  - Job titles list displays correctly
  - All expected job titles are visible
  - Each job title has an edit button (pencil icon)
  - Each job title has a delete button (trash icon)
  - Some job titles have descriptions filled in
  - Job descriptions display with truncation (Show More option) if too long
  - Total record count is displayed

### 5. Bulk Operations on Job Titles

**Seed:** `tests/seed.spec.js`

#### 5.1. Select first job title using checkbox

**File:** `tests/admin/job-titles-select-first.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. Locate the first row in the Job Titles table (Account Assistant)
  3. Click the checkbox in the first row to select it
  4. Verify the checkbox is now checked
  5. Observe if any action buttons or messages appear

**Expected Results:**
  - First row checkbox becomes checked
  - Visual indication of row selection is shown (e.g., row highlight)
  - Selection is registered by the system
  - Bulk action options may become available

#### 5.2. Select multiple job titles

**File:** `tests/admin/job-titles-select-multiple.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. Click the header checkbox to select all job titles on the current page
  3. Verify all checkboxes in the table are now checked
  4. Verify the header checkbox shows it is in 'all selected' state
  5. Observe if a bulk action message or counter appears

**Expected Results:**
  - Header checkbox selects all visible job titles
  - All row checkboxes become checked
  - Visual indication shows multiple selections
  - System registers the bulk selection

#### 5.3. Delete single job title using bulk action

**File:** `tests/admin/job-titles-delete-single.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. Select the first job title by clicking its checkbox
  3. Look for a 'Delete' or 'Delete selected' button that appears
  4. Click on the 'Delete selected' button
  5. Verify a confirmation dialog appears asking 'Yes, Delete'

**Expected Results:**
  - Job title checkbox is selected
  - A bulk delete button appears or is activated
  - Clicking delete triggers a confirmation dialog
  - Confirmation dialog displays a warning about the deletion
  - Confirmation dialog provides options to confirm or cancel

#### 5.4. Confirm deletion of job title

**File:** `tests/admin/job-titles-confirm-delete.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. Select the first job title (Account Assistant) by clicking its checkbox
  3. Click the 'Delete selected' button
  4. Verify the confirmation dialog appears with message asking to confirm deletion
  5. Click 'Yes, Delete' button in the confirmation dialog
  6. Wait for the deletion to process
  7. Verify a success message appears

**Expected Results:**
  - Confirmation dialog displays correctly with Yes/No options
  - Clicking 'Yes, Delete' triggers the deletion process
  - A loading indicator may appear briefly
  - Success message or notification confirms the deletion
  - The deleted job title no longer appears in the list
  - Record count decreases by 1
  - Page remains on the Job Titles list after deletion

#### 5.5. Cancel deletion of job title

**File:** `tests/admin/job-titles-cancel-delete.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. Select a job title by clicking its checkbox
  3. Click the 'Delete selected' button
  4. Verify the confirmation dialog appears
  5. Click 'Cancel' or close the dialog without confirming
  6. Verify the dialog closes

**Expected Results:**
  - Confirmation dialog displays successfully
  - Clicking Cancel closes the dialog
  - No deletion occurs
  - Job title remains in the list unchanged
  - Record count remains the same
  - User returns to the Job Titles list view

#### 5.6. Verify record count after deletion

**File:** `tests/admin/job-titles-record-count.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. Note the initial record count displayed (e.g., '(30) Records Found')
  3. Select the first job title
  4. Click 'Delete selected'
  5. Confirm the deletion with 'Yes, Delete'
  6. Wait for the page to refresh
  7. Verify the new record count is displayed
  8. Confirm that the count has decreased by 1

**Expected Results:**
  - Initial record count is clearly displayed
  - After deletion, the record count updates correctly
  - New count is one less than the original count
  - Page refresh completes successfully
  - Record count message updates dynamically

### 6. Error Handling & Edge Cases

**Seed:** `tests/seed.spec.js`

#### 6.1. Navigate back after deletion

**File:** `tests/admin/job-titles-navigate-back.spec.js`

**Steps:**
  1. Delete a job title from the Job Titles list
  2. Navigate away to another module (e.g., click 'Admin' in sidebar)
  3. Navigate back to Job Titles
  4. Verify the deleted job title is not present in the list

**Expected Results:**
  - Navigation to other modules works correctly
  - Returning to Job Titles shows the updated list
  - Deleted job title does not reappear
  - Changes persist after navigation

#### 6.2. Verify no duplicate selections

**File:** `tests/admin/job-titles-no-duplicates.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. Select a job title by clicking its checkbox
  3. Click the checkbox again to deselect it
  4. Verify the checkbox is now unchecked
  5. Verify the row is no longer highlighted

**Expected Results:**
  - Single click on checked checkbox deselects it
  - Row highlight is removed
  - Selection state is properly toggled
  - No error messages appear

#### 6.3. Verify pagination works with deleted records

**File:** `tests/admin/job-titles-pagination.spec.js`

**Steps:**
  1. Navigate to Job Titles page
  2. If pagination is available, note the current page
  3. Delete a job title from the current page
  4. Verify the pagination updates correctly
  5. Navigate to the next page (if available)
  6. Verify records display correctly on the new page

**Expected Results:**
  - Pagination adjusts after deletion
  - Record count updates in pagination info
  - Navigation between pages works correctly
  - No orphaned or duplicate records appear
