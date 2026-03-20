# SF Record ID Copier

A Chrome extension that lets you copy Salesforce record IDs with one click.

## Features

- Detects Salesforce pages automatically
- Extracts record ID from Lightning Experience and Classic URLs
- One-click copy to clipboard

## Installation (Developer Mode)

1. Clone this repository
   ```bash
   git clone https://github.com/YOUR_USERNAME/sf-record-id-copier.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked**
5. Select the `sf-record-id-copier` folder

## Usage

1. Navigate to any Salesforce record page
2. Click the extension icon in the toolbar
3. Click **Copy to Clipboard**

## Supported URL Patterns

- Lightning: `https://*.lightning.force.com/lightning/r/{Object}/{RecordId}/view`
- Classic: `https://*.salesforce.com/{RecordId}`

## Tech Stack

- Chrome Extension Manifest V3
- Vanilla JavaScript (no dependencies)

## License

MIT
