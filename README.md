💰 My Expenses
A simple, smart, and powerful personal expense tracker

My Expenses is a lightweight, mobile-friendly expense management application designed to help you track spending, manage budgets, monitor recurring bills, and understand your financial habits.

Built using HTML, CSS, and vanilla JavaScript, the application offers a clean interface without requiring a complex backend.

Track your money. Understand your spending. Take control of your finances.

✨ Features
💸 Expense Management
Add, edit, and delete expenses.
Organize expenses by shop and category.
Record payment methods, dates, and notes.
Search transactions and filter by date.
Import transactions from bank CSV files.
📊 Spending Analytics
Monthly spending overview.
Weekly, monthly, and yearly reports.
Interactive spending breakdowns by category.
Six-month spending charts.
Month-over-month comparisons.
Income and savings calculations.
🎯 Budget Tracking
Set monthly spending limits.
Create individual category budgets.
Monitor remaining balances.
Receive visual warnings when approaching or exceeding budgets.
🔄 Recurring Bills
Automatically record recurring monthly expenses.
Create reminders for upcoming bills.
Track overdue payments.
Mark bills as paid.
👥 Shared Expenses
Split expenses equally between multiple people.
Track outstanding balances.
See who owes money.
Mark shared expenses as settled.
☁️ Optional OneDrive Integration
Save financial records to an Excel workbook.
Synchronize expenses through Microsoft OneDrive.
Keep local changes while offline.
Create backups and restore previous versions.
Attach receipt photos to transactions.
🎨 Personalization
Light and dark themes.
Custom accent colors.
Personalized expense categories.
Custom shop logos.
Optional PIN lock.
📱 Mobile-Friendly Experience
Responsive, touch-friendly interface.
Home-screen installation support.
Standalone app display.
Quick expense entry.
🛠️ Tech Stack
Technology	Purpose
HTML5	Application structure
CSS3	Responsive styling and themes
JavaScript	Application functionality
Local Storage	Browser-based data persistence
SheetJS	Excel workbook handling and CSV imports
Microsoft MSAL	Microsoft account authentication
Microsoft Graph API	OneDrive file synchronization
Web App Manifest	Home-screen installation
🚀 Getting Started
1. Clone the repository
git clone https://github.com/YOUR_USERNAME/my-expenses.git
2. Open the project
cd my-expenses
3. Run the application

Serve the project using a local web server.

For example, with Python:

python -m http.server 8000

Open your browser and navigate to:

http://localhost:8000

No npm installation or build process is required.

💾 Data Storage

The application supports two storage modes.

Local Mode

By default, expenses are stored in your browser using Local Storage.

No account or cloud configuration is required.

OneDrive Mode

For cloud synchronization, configure a Microsoft Entra application and add its client ID to index.html:

const CLIENT_ID = 'YOUR_APPLICATION_CLIENT_ID';

The application uses Microsoft authentication and requests the Files.ReadWrite permission.

Expense records are stored in:

MyExpenses.xlsx

Additional OneDrive folders are used for backups and receipt photos.

Note: OneDrive integration requires appropriate Microsoft Entra app registration and redirect URI configuration.

📂 Project Structure
my-expenses/
│
├── index.html       # Main application
├── manifest.json    # Web app configuration
├── icon.png         # Application icon
├── sw.js            # Service worker reference
└── README.md        # Project documentation

Important: The application references sw.js, but that file was not included in the supplied files. Add it if you want service-worker functionality.

📖 How to Use
Open the application.
Add your frequently visited shops or bill providers.
Select a shop to record an expense.
Enter the amount, category, and payment details.
Set your monthly budget.
Visit Reports to analyze spending patterns.
Manage recurring bills and income under More.
Use History to search previous transactions.
🔐 Privacy & Security
Local Mode stores expense data in the current browser.
OneDrive Mode uses Microsoft account authentication.
An optional PIN lock provides an additional interface-level access check.
Cloud synchronization uses Microsoft Graph API.

Security note: The PIN lock is not encryption. Local browser data should not be considered securely encrypted.

🔮 Future Improvements
Multi-currency support.
Advanced expense forecasting.
Custom financial dashboards.
Improved offline functionality.
Automated spending insights.
Additional data export options.
👨‍💻 Author

Saikat Tripathi

⭐ Support

If you find My Expenses useful, consider giving this repository a ⭐ on GitHub!

Made to make everyday expense tracking simpler.
