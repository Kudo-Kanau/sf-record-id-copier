// SalesforceのURLからレコードIDを抽出する
// 例: https://mycompany.lightning.force.com/lightning/r/Lead/00Q5g00000XXXXX/view
//     → "00Q5g00000XXXXX"
function extractRecordId(url) {
  // Lightning Experience のパターン: /lightning/r/ObjectName/RecordId/view
  const lightningMatch = url.match(/\/lightning\/r\/\w+\/([a-zA-Z0-9]{15,18})/);
  if (lightningMatch) return lightningMatch[1];

  // Classic のパターン: /ObjectId
  const classicMatch = url.match(/\/([a-zA-Z0-9]{15,18})(?:\?|$|\/)/);
  if (classicMatch) return classicMatch[1];

  return null;
}

// Salesforceのドメインかどうかチェック
function isSalesforceUrl(url) {
  return /\.(force|salesforce|lightning\.force)\.com/.test(url) ||
         /\.my\.salesforce\.com/.test(url);
}

// UIを更新する
function render(state) {
  const content = document.getElementById('content');

  if (state.type === 'not-sf') {
    content.innerHTML = `
      <div class="status not-sf">
        This page is not a Salesforce page.
      </div>
    `;
    return;
  }

  if (state.type === 'no-record') {
    content.innerHTML = `
      <div class="status sf">
        Salesforce page detected, but no record ID found in URL.
      </div>
    `;
    return;
  }

  if (state.type === 'found') {
    content.innerHTML = `
      <div class="status sf">
        <div class="label">Record ID</div>
        <div class="record-id">${state.recordId}</div>
      </div>
      <button class="copy-btn" id="copyBtn">Copy ID</button>
      <button class="copy-btn" id="copyUrlBtn" style="margin-top:8px; background:#032D60;">Copy URL</button>
    `;

    document.getElementById('copyBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(state.recordId);
        const btn = document.getElementById('copyBtn');
        btn.textContent = 'Copied!';
        btn.className = 'copied';
        setTimeout(() => {
          btn.textContent = 'Copy to Clipboard';
          btn.className = 'copy-btn';
        }, 1500);
      } catch (err) {
        console.error('Copy failed:', err);
      }
    });
    document.getElementById('copyUrlBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(state.url);
        const btn = document.getElementById('copyUrlBtn');
        btn.textContent = 'Copied!';
        btn.className = 'copied';
        setTimeout(() => {
          btn.textContent = 'Copy URL';
          btn.className = 'copy-btn';
          btn.style.marginTop = '8px';
          btn.style.background = '#032D60';
        }, 1500);
      } catch (err) {
        console.error('Copy failed:', err);
      }
    });
  }
}

// メイン処理：現在のタブのURLを取得して判定
async function main() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = tab.url || '';

    if (!isSalesforceUrl(url)) {
      render({ type: 'not-sf' });
      return;
    }

    const recordId = extractRecordId(url);
    if (!recordId) {
      render({ type: 'no-record' });
      return;
    }

    render({ type: 'found', recordId, url });
  } catch (err) {
    console.error('Error:', err);
    render({ type: 'not-sf' });
  }
}

main();
