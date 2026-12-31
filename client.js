window.__ModuleLoader__.load({
  id: 'dsh-delta-loadout-guide',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const PACKAGE_NAME = 'dsh-delta-loadout-guide'
    const PANEL_ID = PACKAGE_NAME + ':loadout-guide'
    const NS = 'viewE70d3c4a.guide'
    const GUIDE_API = 'dsh-delta-loadout-guide/api/guide'

    const LOCALE_TEXT = {
      zh: {
        entryLabel: '卡战备购买图',
        eyebrow: '行动准备 · 购买示意图',
        pageTitle: '三角洲行动 · 卡战备购买图',
        pageSubtitle: '按行动模式查看卡战备目标，以及每件装备的战备值、价格和差值。',
        manualBadge: '手动触发行情 · 不自动抓取',
        modesLabel: '行动模式',
        planCount: '方案数量',
        planLabel: '方案',
        targetLabel: '卡战备目标',
        totalCost: '合计花费',
        purchaseOrder: '逐件购买顺序',
        itemColumn: '购买项目',
        readinessValue: '战备值',
        priceValue: '价格',
        differenceValue: '差值',
        differenceNote: '差值 = 战备值 − 价格；正数表示战备估值高于参考价',
        totalReadiness: '合计战备值',
        totalDifference: '合计差值',
        priceSource: '价格来源',
        updatedAt: '更新时间',
        updateNow: '更新数据',
        updating: '更新中…',
        updateHint: '点击后从 DerGame 拉取最新行情并重算全部方案；不会在后台自动更新。',
        updateDone: '已更新为最新行情',
        updateFailed: '更新失败，已保留原数据。',
        updateNetworkError: '无法连接更新服务，请确认插件宿主正在运行后重试。',
        openSourceTitle: '打开价格来源',
        noPlansTitle: '暂无方案',
        noModesTitle: '暂无可用模式',
        noPlansBody: '当前没有卡战备数据。可点击页面右上角的「更新数据」拉取 DerGame 行情并重算，或请在对话中要求更新。',
        noPlansHint: '本页不自动抓价；点击「更新数据」才会拉取 DerGame 行情并重算。',
      },
      en: {
        entryLabel: 'Loadout purchase guide',
        eyebrow: 'Operation prep · Purchase guide',
        pageTitle: 'Delta Force loadout purchase guide',
        pageSubtitle: 'Review each loadout target and every item’s readiness value, price and difference.',
        manualBadge: 'Manual price refresh · no auto-fetch',
        modesLabel: 'Operation modes',
        planCount: 'Plan count',
        planLabel: 'Plan',
        targetLabel: 'Loadout target',
        totalCost: 'Total cost',
        purchaseOrder: 'Purchase order',
        itemColumn: 'Purchase item',
        readinessValue: 'Readiness value',
        priceValue: 'Price',
        differenceValue: 'Difference',
        differenceNote: 'Difference = readiness value − price; positive means readiness exceeds the reference price',
        totalReadiness: 'Total readiness',
        totalDifference: 'Total difference',
        priceSource: 'Price source',
        updatedAt: 'Updated',
        updateNow: 'Update data',
        updating: 'Updating…',
        updateHint: 'Click to fetch the latest DerGame market table and recalculate all plans. It never updates automatically in the background.',
        updateDone: 'Updated to the latest market data',
        updateFailed: 'Update failed; the previous data was kept.',
        updateNetworkError: 'Could not reach the update service. Check that the plugin host is running and try again.',
        openSourceTitle: 'Open price source',
        noPlansTitle: 'No plans yet',
        noModesTitle: 'No modes available',
        noPlansBody: 'There is no loadout data yet. Click “Update data” at the top right to fetch DerGame prices and recalculate, or ask for an update in conversation.',
        noPlansHint: 'This page never fetches automatically. Click “Update data” to fetch DerGame prices and recalculate.',
      },
    }

    const CSS = `
.dfg-page {
  --dfg-accent: var(--dsw-alias-brand-primary);
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  padding-top: var(--dsh-frame-top-clearance, 0px);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
html[data-windows-titlebar] .dfg-page {
  padding-top: 0;
}
.dfg-page *,
.dfg-page *::before,
.dfg-page *::after {
  box-sizing: border-box;
}
.dfg-shell {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(24px, 4vw, 46px) clamp(18px, 4vw, 44px) clamp(32px, 5vw, 60px);
}
.dfg-hero {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.dfg-eyebrow {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 8px;
  color: var(--dfg-accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  line-height: 1.2;
  text-transform: uppercase;
}
.dfg-eyebrow-icon {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dfg-accent);
}
.dfg-hero-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px 32px;
}
.dfg-hero-copy {
  flex: 1 1 420px;
  min-width: 0;
}
.dfg-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: clamp(25px, 3.2vw, 38px);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.22;
  overflow-wrap: anywhere;
}
.dfg-subtitle {
  margin: 10px 0 0;
  max-width: 68ch;
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
  line-height: 1.7;
}
.dfg-manual-badge {
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: 7px;
  padding: 7px 11px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.4;
  white-space: nowrap;
}
.dfg-hero-status {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}
.dfg-page-updated {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0 3px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.4;
  white-space: nowrap;
}
.dfg-page-updated-time {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.dfg-hero-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 10px 12px;
}
.dfg-update-button {
  appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  gap: 7px;
  min-height: 36px;
  padding: 7px 14px;
  border: 1px solid var(--dfg-accent);
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dfg-accent);
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease, opacity 0.16s ease;
}
.dfg-update-button:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2);
}
.dfg-update-button:active:not(:disabled) {
  border-color: var(--dsw-alias-brand-primary);
}
.dfg-update-button:focus-visible {
  outline: 2px solid var(--dfg-accent);
  outline-offset: 2px;
}
.dfg-update-button:disabled {
  cursor: wait;
  opacity: 0.72;
}
.dfg-refresh-glyph {
  display: block;
  flex: none;
}
.dfg-update-button[aria-busy="true"] .dfg-refresh-glyph {
  animation: dfg-refresh-spin 0.9s linear infinite;
}
.dfg-update-notice {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  max-width: 360px;
  color: var(--dsw-alias-state-success-primary);
  font-size: 12px;
  line-height: 1.5;
  text-align: right;
  overflow-wrap: anywhere;
}
.dfg-update-notice::before {
  content: "";
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.dfg-update-notice-error {
  color: var(--dsw-alias-state-error-primary);
}
@keyframes dfg-refresh-spin {
  to {
    transform: rotate(360deg);
  }
}
.dfg-tabs-wrap {
  display: flex;
  margin-top: 26px;
}
.dfg-tabs {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  padding: 4px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
  overflow-x: auto;
  scrollbar-width: thin;
}
.dfg-tab {
  appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  gap: 8px;
  min-height: 34px;
  padding: 6px 14px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}
.dfg-tab:hover {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.dfg-tab[aria-selected="true"] {
  border-color: var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
.dfg-tab-count {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.dfg-tab[aria-selected="true"] .dfg-tab-count {
  border-color: var(--dsw-alias-border-l2);
  color: var(--dfg-accent);
}
.dfg-tab:focus-visible,
.dfg-source-link:focus-visible {
  outline: 2px solid var(--dfg-accent);
  outline-offset: 2px;
}
.dfg-mode-panel {
  margin-top: 18px;
  border-radius: 18px;
  outline: none;
}
.dfg-mode-panel:focus-visible {
  outline: 2px solid var(--dfg-accent);
  outline-offset: 6px;
}
.dfg-plans {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.dfg-plan {
  overflow: hidden;
  min-width: 0;
  border: 1px solid var(--dsw-alias-border-l1);
  border-top: 2px solid var(--dfg-accent);
  border-radius: 16px;
  background: var(--dsw-alias-bg-layer-1);
}
.dfg-plan-head {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  padding: 24px 26px 22px;
}
.dfg-plan-heading {
  flex: none;
  min-width: 0;
}
.dfg-plan-kicker {
  display: block;
  margin-bottom: 8px;
  color: var(--dfg-accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.2;
  text-transform: uppercase;
}
.dfg-plan-target {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: clamp(18px, 2vw, 23px);
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.dfg-totals {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  width: min(100%, 600px);
  flex: none;
}
.dfg-total {
  min-width: 0;
  padding: 10px 13px 11px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2);
  text-align: left;
}
.dfg-total-label {
  display: block;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.4;
}
.dfg-total-value {
  display: flex;
  align-items: baseline;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 2px 5px;
  margin-top: 2px;
}
.dfg-total-number {
  color: var(--dsw-alias-label-primary);
  font-size: clamp(21px, 2vw, 26px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.25;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dfg-unit {
  margin-left: 4px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0;
  white-space: nowrap;
}
.dfg-total-unit {
  margin-left: 0;
  font-size: 12px;
}
.dfg-plan-body {
  padding: 2px 26px 26px;
}
.dfg-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 5px 16px;
  margin: 0 0 13px;
}
.dfg-section-title {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.4;
}
.dfg-diff-note {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.5;
}
.dfg-steps {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dfg-steps-head {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) 102px 132px 104px;
  column-gap: 13px;
  margin-bottom: 13px;
  padding: 0 0 9px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.4;
}
.dfg-steps-head > span:nth-child(n + 3) {
  text-align: right;
}
.dfg-step {
  position: relative;
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) 102px 132px 104px;
  align-items: start;
  column-gap: 13px;
  padding: 0 0 15px;
}
.dfg-step:last-child {
  padding-bottom: 0;
}
.dfg-step::before {
  content: "";
  position: absolute;
  top: 31px;
  bottom: 0;
  left: 15.5px;
  width: 1px;
  background: var(--dsw-alias-border-l2);
}
.dfg-step:last-child::before {
  display: none;
}
.dfg-step-marker {
  position: relative;
  z-index: 1;
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--dfg-accent);
  border-radius: 50%;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dfg-accent);
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
  line-height: 1;
}
.dfg-step-name {
  min-width: 0;
  padding-top: 5px;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.dfg-step-readiness,
.dfg-step-price,
.dfg-step-difference {
  padding-top: 5px;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.6;
  text-align: right;
  white-space: nowrap;
}
.dfg-step-readiness {
  color: var(--dsw-alias-label-secondary);
}
.dfg-step-difference {
  font-weight: 700;
}
.dfg-step-label {
  display: none;
}
.dfg-step-value {
  white-space: nowrap;
}
.dfg-diff-positive {
  color: var(--dfg-accent);
}
.dfg-plan-meta {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px 32px;
  padding: 16px 26px 18px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
}
.dfg-meta-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.dfg-meta-sources {
  flex: 1 1 300px;
}
.dfg-meta-updated {
  flex: 0 1 auto;
}
.dfg-meta-label {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  line-height: 1.4;
}
.dfg-sources {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  min-width: 0;
}
.dfg-source {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.dfg-source-link {
  border-radius: 2px;
  color: var(--dfg-accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
}
.dfg-source-link:hover {
  text-decoration-thickness: 2px;
}
.dfg-time {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  line-height: 1.55;
}
.dfg-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 330px;
  padding: 48px 28px 50px;
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 18px;
  background: var(--dsw-alias-bg-layer-1);
  text-align: center;
}
.dfg-empty-icon {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  margin-bottom: 20px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 22px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dfg-accent);
}
.dfg-empty-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.dfg-empty-body {
  max-width: 52ch;
  margin: 10px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
  line-height: 1.75;
}
.dfg-empty-hint {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  margin: 22px 0 0;
  padding: 6px 11px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.45;
}
.dfg-empty-hint svg {
  flex: none;
}
@media (max-width: 640px) {
  .dfg-shell {
    padding: 24px 16px 40px;
  }
  .dfg-hero {
    gap: 13px;
  }
  .dfg-manual-badge {
    white-space: normal;
  }
  .dfg-hero-status {
    align-items: flex-start;
    max-width: 100%;
  }
  .dfg-hero-actions {
    justify-content: flex-start;
  }
  .dfg-update-notice {
    justify-content: flex-start;
    text-align: left;
  }
  .dfg-tabs-wrap {
    margin-top: 20px;
  }
  .dfg-tabs {
    width: 100%;
  }
  .dfg-tab {
    flex: 1 0 auto;
  }
  .dfg-plan-head {
    flex-direction: column;
    align-items: stretch;
    gap: 15px;
    padding: 20px 18px 18px;
  }
  .dfg-totals {
    grid-template-columns: 1fr;
    gap: 7px;
    width: 100%;
  }
  .dfg-total {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    min-width: 0;
    padding: 10px 12px;
    text-align: left;
  }
  .dfg-total-value {
    justify-content: flex-end;
    margin-top: 0;
  }
  .dfg-total-number {
    font-size: 22px;
  }
  .dfg-plan-body {
    padding: 4px 18px 20px;
  }
  .dfg-step {
    grid-template-columns: 30px repeat(3, minmax(0, 1fr));
    column-gap: 8px;
    row-gap: 4px;
  }
  .dfg-steps-head {
    display: none;
  }
  .dfg-step-name {
    grid-column: 2 / -1;
    grid-row: 1;
  }
  .dfg-step-marker {
    grid-column: 1;
    grid-row: 1 / span 2;
  }
  .dfg-step-readiness,
  .dfg-step-price,
  .dfg-step-difference {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1px;
    grid-row: 2;
    padding-top: 0;
    font-size: 13px;
    line-height: 1.4;
    text-align: left;
  }
  .dfg-step-readiness {
    grid-column: 2;
  }
  .dfg-step-price {
    grid-column: 3;
  }
  .dfg-step-difference {
    grid-column: 4;
  }
  .dfg-step-label {
    display: block;
    color: var(--dsw-alias-label-secondary);
    font-size: 10px;
    font-weight: 500;
    line-height: 1.3;
  }
  .dfg-step-price .dfg-unit {
    display: none;
  }
  .dfg-step-marker {
    width: 30px;
    height: 30px;
  }
  .dfg-step::before {
    top: 29px;
    left: 14.5px;
  }
  .dfg-plan-meta {
    flex-direction: column;
    gap: 13px;
    padding: 15px 18px 17px;
  }
  .dfg-meta-sources,
  .dfg-meta-updated {
    flex: 0 1 auto;
  }
  .dfg-empty {
    min-height: 300px;
    padding: 38px 20px 40px;
    border-radius: 16px;
  }
  .dfg-empty-icon {
    width: 68px;
    height: 68px;
    margin-bottom: 17px;
    border-radius: 20px;
  }
  .dfg-empty-title {
    font-size: 19px;
  }
}
@media (max-width: 420px) {
  .dfg-step-price .dfg-unit {
    display: none;
  }
  .dfg-empty-hint {
    border-radius: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dfg-tab {
    transition: none;
  }
  .dfg-update-button[aria-busy="true"] .dfg-refresh-glyph {
    animation: none;
  }
}
`

    // __DSH_GUIDE_DATA_START__
    const GUIDE = {
      "schemaVersion": 1,
      "currencyLabel": "哈夫币",
      "modes": [
        {
          "id": "confidential",
          "name": "机密",
          "plans": [
            {
              "id": "confidential-112500-save",
              "target": "机密·大坝/长弓｜112,500 · 省钱 → 166,700战备·34格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "NTGame 战备门槛表（2026-11-09 核验）",
                  "url": "https://ntgame.com/delta-force/beginner-guide/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜M700狙击步枪",
                  "readiness": 112900,
                  "price": 120000,
                  "difference": -7100
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜强袭战术背心 · 14格（瞄准速度 -1%）",
                  "readiness": 24600,
                  "price": 25300,
                  "difference": -700
                },
                {
                  "name": "背包｜GA野战背包 · 20格",
                  "readiness": 22800,
                  "price": 23200,
                  "difference": -400
                }
              ],
              "total": 175500,
              "totalReadiness": 166700,
              "totalDifference": -8800
            },
            {
              "id": "confidential-112500-carry",
              "target": "机密·大坝/长弓｜112,500 · 多带出 → 292,400战备·45格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "NTGame 战备门槛表（2026-11-09 核验）",
                  "url": "https://ntgame.com/delta-force/beginner-guide/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜M700狙击步枪",
                  "readiness": 112900,
                  "price": 120000,
                  "difference": -7100
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜GIR野战胸挂 · 20格",
                  "readiness": 119800,
                  "price": 124200,
                  "difference": -4400
                },
                {
                  "name": "背包｜GT1户外登山包 · 25格（移动速度 -1%）",
                  "readiness": 53300,
                  "price": 55000,
                  "difference": -1700
                }
              ],
              "total": 306200,
              "totalReadiness": 292400,
              "totalDifference": -13800
            },
            {
              "id": "confidential-187500-save",
              "target": "机密·航天/巴克什｜187,500 · 省钱 → 212,100战备·34格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "NTGame 战备门槛表（2026-11-09 核验）",
                  "url": "https://ntgame.com/delta-force/beginner-guide/"
                },
                {
                  "label": "DFTTK 配件兼容库（数据集 20261210-midseason-balance.1）",
                  "url": "https://dfttk.com/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜M700狙击步枪",
                  "readiness": 112900,
                  "price": 120000,
                  "difference": -7100
                },
                {
                  "name": "主武器配件·瞄具｜ACOG精准六倍镜",
                  "readiness": 45400,
                  "price": 12800,
                  "difference": 32600
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜强袭战术背心 · 14格（瞄准速度 -1%）",
                  "readiness": 24600,
                  "price": 25300,
                  "difference": -700
                },
                {
                  "name": "背包｜GA野战背包 · 20格",
                  "readiness": 22800,
                  "price": 23200,
                  "difference": -400
                }
              ],
              "total": 188300,
              "totalReadiness": 212100,
              "totalDifference": 23800
            },
            {
              "id": "confidential-187500-carry",
              "target": "机密·航天/巴克什｜187,500 · 多带出 → 292,400战备·45格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "NTGame 战备门槛表（2026-11-09 核验）",
                  "url": "https://ntgame.com/delta-force/beginner-guide/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜M700狙击步枪",
                  "readiness": 112900,
                  "price": 120000,
                  "difference": -7100
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜GIR野战胸挂 · 20格",
                  "readiness": 119800,
                  "price": 124200,
                  "difference": -4400
                },
                {
                  "name": "背包｜GT1户外登山包 · 25格（移动速度 -1%）",
                  "readiness": 53300,
                  "price": 55000,
                  "difference": -1700
                }
              ],
              "total": 306200,
              "totalReadiness": 292400,
              "totalDifference": -13800
            }
          ]
        },
        {
          "id": "top-secret",
          "name": "绝密",
          "plans": [
            {
              "id": "top-secret-550000-save",
              "target": "绝密·巴克什｜550,000 · 省钱 → 559,300战备·34格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "NTGame 战备门槛表（2026-11-09 核验）",
                  "url": "https://ntgame.com/delta-force/beginner-guide/"
                },
                {
                  "label": "DFTTK 配件兼容库（数据集 20261210-midseason-balance.1）",
                  "url": "https://dfttk.com/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜SR-25射手步枪",
                  "readiness": 269900,
                  "price": 286200,
                  "difference": -16300
                },
                {
                  "name": "主武器配件·枪管｜SR25新星超长枪管",
                  "readiness": 72100,
                  "price": 24300,
                  "difference": 47800
                },
                {
                  "name": "主武器配件·枪托｜锚点导轨后托",
                  "readiness": 35900,
                  "price": 17200,
                  "difference": 18700
                },
                {
                  "name": "主武器配件·瞄具｜XCOG突击3.5倍瞄准镜",
                  "readiness": 69800,
                  "price": 14800,
                  "difference": 55000
                },
                {
                  "name": "主武器配件·后握把｜平衡握把底座",
                  "readiness": 30500,
                  "price": 19100,
                  "difference": 11400
                },
                {
                  "name": "主武器配件·功能配件｜PERST-7蓝色激光镭指",
                  "readiness": 27300,
                  "price": 17200,
                  "difference": 10100
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜强袭战术背心 · 14格（瞄准速度 -1%）",
                  "readiness": 24600,
                  "price": 25300,
                  "difference": -700
                },
                {
                  "name": "背包｜GA野战背包 · 20格",
                  "readiness": 22800,
                  "price": 23200,
                  "difference": -400
                }
              ],
              "total": 434300,
              "totalReadiness": 559300,
              "totalDifference": 125000
            },
            {
              "id": "top-secret-550000-carry",
              "target": "绝密·巴克什｜550,000 · 多带出 → 558,366战备·45格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "NTGame 战备门槛表（2026-11-09 核验）",
                  "url": "https://ntgame.com/delta-force/beginner-guide/"
                },
                {
                  "label": "DFTTK 配件兼容库（数据集 20261210-midseason-balance.1）",
                  "url": "https://dfttk.com/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜M700狙击步枪",
                  "readiness": 112900,
                  "price": 120000,
                  "difference": -7100
                },
                {
                  "name": "主武器配件·枪口｜M7实用消音器",
                  "readiness": 36300,
                  "price": 23800,
                  "difference": 12500
                },
                {
                  "name": "主武器配件·枪托｜通用托腮板",
                  "readiness": 16200,
                  "price": 16100,
                  "difference": 100
                },
                {
                  "name": "主武器配件·瞄具｜XCOG突击3.5倍瞄准镜",
                  "readiness": 69800,
                  "price": 14800,
                  "difference": 55000
                },
                {
                  "name": "主武器配件·前握把｜相位战斗前握把",
                  "readiness": 45300,
                  "price": 44500,
                  "difference": 800
                },
                {
                  "name": "主武器配件·后握把｜平衡握把底座",
                  "readiness": 30500,
                  "price": 19100,
                  "difference": 11400
                },
                {
                  "name": "主武器配件·功能配件｜HVK旋风强化导气",
                  "readiness": 67866,
                  "price": 50086,
                  "difference": 17780
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜GIR野战胸挂 · 20格",
                  "readiness": 119800,
                  "price": 124200,
                  "difference": -4400
                },
                {
                  "name": "背包｜GT1户外登山包 · 25格（移动速度 -1%）",
                  "readiness": 53300,
                  "price": 55000,
                  "difference": -1700
                }
              ],
              "total": 474586,
              "totalReadiness": 558366,
              "totalDifference": 83780
            },
            {
              "id": "top-secret-600000-save",
              "target": "绝密·航天基地｜600,000 · 省钱 → 608,100战备·38格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "NTGame 战备门槛表（2026-11-09 核验）",
                  "url": "https://ntgame.com/delta-force/beginner-guide/"
                },
                {
                  "label": "DFTTK 配件兼容库（数据集 20261210-midseason-balance.1）",
                  "url": "https://dfttk.com/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜SR-25射手步枪",
                  "readiness": 269900,
                  "price": 286200,
                  "difference": -16300
                },
                {
                  "name": "主武器配件·枪口｜M7实用消音器",
                  "readiness": 36300,
                  "price": 23800,
                  "difference": 12500
                },
                {
                  "name": "主武器配件·枪管｜SR25新星超长枪管",
                  "readiness": 72100,
                  "price": 24300,
                  "difference": 47800
                },
                {
                  "name": "主武器配件·枪托｜锚点导轨后托",
                  "readiness": 35900,
                  "price": 17200,
                  "difference": 18700
                },
                {
                  "name": "主武器配件·瞄具｜XCOG突击3.5倍瞄准镜",
                  "readiness": 69800,
                  "price": 14800,
                  "difference": 55000
                },
                {
                  "name": "主武器配件·前握把｜ZFSG战术握把",
                  "readiness": 3500,
                  "price": 3500,
                  "difference": 0
                },
                {
                  "name": "主武器配件·后握把｜平衡握把底座",
                  "readiness": 30500,
                  "price": 19100,
                  "difference": 11400
                },
                {
                  "name": "主武器配件·功能配件｜PERST-7蓝色激光镭指",
                  "readiness": 27300,
                  "price": 17200,
                  "difference": 10100
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜强袭战术背心 · 14格（瞄准速度 -1%）",
                  "readiness": 24600,
                  "price": 25300,
                  "difference": -700
                },
                {
                  "name": "背包｜野战徒步背包 · 24格（移动速度 -2%）",
                  "readiness": 31800,
                  "price": 29100,
                  "difference": 2700
                }
              ],
              "total": 467500,
              "totalReadiness": 608100,
              "totalDifference": 140600
            },
            {
              "id": "top-secret-600000-carry",
              "target": "绝密·航天基地｜600,000 · 多带出 → 609,300战备·45格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "NTGame 战备门槛表（2026-11-09 核验）",
                  "url": "https://ntgame.com/delta-force/beginner-guide/"
                },
                {
                  "label": "DFTTK 配件兼容库（数据集 20261210-midseason-balance.1）",
                  "url": "https://dfttk.com/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜K437突击步枪",
                  "readiness": 219600,
                  "price": 224300,
                  "difference": -4700
                },
                {
                  "name": "主武器配件·枪口｜M7实用消音器",
                  "readiness": 36300,
                  "price": 23800,
                  "difference": 12500
                },
                {
                  "name": "主武器配件·枪托｜锚点导轨后托",
                  "readiness": 35900,
                  "price": 17200,
                  "difference": 18700
                },
                {
                  "name": "主武器配件·瞄具｜XCOG突击3.5倍瞄准镜",
                  "readiness": 69800,
                  "price": 14800,
                  "difference": 55000
                },
                {
                  "name": "主武器配件·前握把｜折叠握把",
                  "readiness": 10400,
                  "price": 10800,
                  "difference": -400
                },
                {
                  "name": "主武器配件·后握把｜平衡握把底座",
                  "readiness": 30500,
                  "price": 19100,
                  "difference": 11400
                },
                {
                  "name": "主武器配件·功能配件｜PERST-7蓝色激光镭指",
                  "readiness": 27300,
                  "price": 17200,
                  "difference": 10100
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜GIR野战胸挂 · 20格",
                  "readiness": 119800,
                  "price": 124200,
                  "difference": -4400
                },
                {
                  "name": "背包｜GT1户外登山包 · 25格（移动速度 -1%）",
                  "readiness": 53300,
                  "price": 55000,
                  "difference": -1700
                }
              ],
              "total": 513400,
              "totalReadiness": 609300,
              "totalDifference": 95900
            },
            {
              "id": "top-secret-780000-save",
              "target": "绝密·潮汐监狱｜780,000 · 省钱 → 788,300战备·40格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "九游/鹰眼 战备门槛攻略（2026-12-05）",
                  "url": "https://www.9game.cn/sjzxd/12255365.html"
                },
                {
                  "label": "DFTTK 配件兼容库（数据集 20261210-midseason-balance.1）",
                  "url": "https://dfttk.com/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜SR-25射手步枪",
                  "readiness": 269900,
                  "price": 286200,
                  "difference": -16300
                },
                {
                  "name": "主武器配件·枪口｜M7实用消音器",
                  "readiness": 36300,
                  "price": 23800,
                  "difference": 12500
                },
                {
                  "name": "主武器配件·枪管｜SR25新星超长枪管",
                  "readiness": 72100,
                  "price": 24300,
                  "difference": 47800
                },
                {
                  "name": "主武器配件·枪托｜锚点导轨后托",
                  "readiness": 35900,
                  "price": 17200,
                  "difference": 18700
                },
                {
                  "name": "主武器配件·弹匣｜SR25 20发弹匣",
                  "readiness": 27000,
                  "price": 25000,
                  "difference": 2000
                },
                {
                  "name": "主武器配件·护木｜SR-25主宰者护木",
                  "readiness": 33600,
                  "price": 26700,
                  "difference": 6900
                },
                {
                  "name": "主武器配件·瞄具｜XCOG突击3.5倍瞄准镜",
                  "readiness": 69800,
                  "price": 14800,
                  "difference": 55000
                },
                {
                  "name": "主武器配件·前握把｜X25U斜侧战斗握把",
                  "readiness": 33300,
                  "price": 31800,
                  "difference": 1500
                },
                {
                  "name": "主武器配件·后握把｜平衡握把底座",
                  "readiness": 30500,
                  "price": 19100,
                  "difference": 11400
                },
                {
                  "name": "主武器配件·功能配件｜AR轻薄握把片",
                  "readiness": 62700,
                  "price": 48200,
                  "difference": 14500
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜突击者战术背心 · 16格（移动速度 -1%）",
                  "readiness": 57000,
                  "price": 57300,
                  "difference": -300
                },
                {
                  "name": "背包｜D2战术登山包 · 24格（移动速度 -1%）",
                  "readiness": 53800,
                  "price": 52800,
                  "difference": 1000
                }
              ],
              "total": 634200,
              "totalReadiness": 788300,
              "totalDifference": 154100
            },
            {
              "id": "top-secret-780000-carry",
              "target": "绝密·潮汐监狱｜780,000 · 多带出 → 790,300战备·45格",
              "updatedAt": "2026-12-30T10:09:12+08:00",
              "priceSources": [
                {
                  "label": "DerGame 价格表（API 表格式响应，抓取 2026-12-30 10:09:12）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "DerGame 战备估值（源自报更新 2026-12-29 19:36:32）",
                  "url": "https://dergame.cn/"
                },
                {
                  "label": "九游/鹰眼 战备门槛攻略（2026-12-05）",
                  "url": "https://www.9game.cn/sjzxd/12255365.html"
                },
                {
                  "label": "DFTTK 配件兼容库（数据集 20261210-midseason-balance.1）",
                  "url": "https://dfttk.com/"
                }
              ],
              "items": [
                {
                  "name": "主武器｜SR-25射手步枪",
                  "readiness": 269900,
                  "price": 286200,
                  "difference": -16300
                },
                {
                  "name": "主武器配件·枪口｜M7实用消音器",
                  "readiness": 36300,
                  "price": 23800,
                  "difference": 12500
                },
                {
                  "name": "主武器配件·枪管｜SR25新星超长枪管",
                  "readiness": 72100,
                  "price": 24300,
                  "difference": 47800
                },
                {
                  "name": "主武器配件·枪托｜锚点导轨后托",
                  "readiness": 35900,
                  "price": 17200,
                  "difference": 18700
                },
                {
                  "name": "主武器配件·护木｜SR-25主宰者护木",
                  "readiness": 33600,
                  "price": 26700,
                  "difference": 6900
                },
                {
                  "name": "主武器配件·瞄具｜XCOG突击3.5倍瞄准镜",
                  "readiness": 69800,
                  "price": 14800,
                  "difference": 55000
                },
                {
                  "name": "主武器配件·后握把｜平衡握把底座",
                  "readiness": 30500,
                  "price": 19100,
                  "difference": 11400
                },
                {
                  "name": "主武器配件·功能配件｜AR轻薄握把片",
                  "readiness": 62700,
                  "price": 48200,
                  "difference": 14500
                },
                {
                  "name": "头盔｜户外棒球帽（破损） · 听力 +10%",
                  "readiness": 6400,
                  "price": 7000,
                  "difference": -600
                },
                {
                  "name": "胸挂｜GIR野战胸挂 · 20格",
                  "readiness": 119800,
                  "price": 124200,
                  "difference": -4400
                },
                {
                  "name": "背包｜GT1户外登山包 · 25格（移动速度 -1%）",
                  "readiness": 53300,
                  "price": 55000,
                  "difference": -1700
                }
              ],
              "total": 646500,
              "totalReadiness": 790300,
              "totalDifference": 143800
            }
          ]
        }
      ]
    };
    // __DSH_GUIDE_DATA_END__

    function ClipboardGlyph(props) {
      const size = props.size || 18
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        focusable: 'false',
        style: { display: 'block', flex: '0 0 auto' },
      },
      h('rect', { x: 5, y: 4, width: 14, height: 17, rx: 3, stroke: 'currentColor', strokeWidth: 1.7 }),
      h('rect', { x: 8.5, y: 2.4, width: 7, height: 3.8, rx: 1.4, fill: 'currentColor' }),
      h('path', { d: 'M8.3 10.2h5.4M8.3 14h4.2M8.3 17.8h3', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' }),
      h('path', { d: 'M14.8 16.5l1.5 1.5 2.9-3.2', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function ClockGlyph(props) {
      const size = props.size || 15
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        focusable: 'false',
        style: { display: 'block', flex: '0 0 auto' },
      },
      h('circle', { cx: 12, cy: 12, r: 8.5, stroke: 'currentColor', strokeWidth: 1.7 }),
      h('path', { d: 'M12 7.5v5l3.2 1.9', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function RefreshGlyph() {
      return h('svg', {
        className: 'dfg-refresh-glyph',
        width: 15,
        height: 15,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        focusable: 'false',
      },
      h('path', { d: 'M20 11a8.1 8.1 0 0 0-14.5-4.2L4 8.6M4 4v4.6h4.6M4 13a8.1 8.1 0 0 0 14.5 4.2L20 15.4M20 20v-4.6h-4.6', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function ExternalGlyph() {
      return h('svg', {
        width: 11,
        height: 11,
        viewBox: '0 0 12 12',
        fill: 'none',
        'aria-hidden': 'true',
        focusable: 'false',
        style: { display: 'inline-block', marginLeft: '3px', verticalAlign: '-1px' },
      },
      h('path', { d: 'M4 2h6v6M10 2L4.5 7.5', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function useLocaleSnapshot(locale) {
      const [snapshot, setSnapshot] = React.useState(() => locale.getLocale())
      React.useEffect(() => {
        let mounted = true
        const update = () => {
          if (mounted) setSnapshot(locale.getLocale())
        }
        update()
        const unsubscribe = locale.subscribe(update)
        return () => {
          mounted = false
          unsubscribe()
        }
      }, [locale])
      return snapshot
    }

    function formatNumber(value, localeTag) {
      try {
        return new Intl.NumberFormat(localeTag || undefined, { maximumFractionDigits: 0 }).format(value)
      } catch (error) {
        return String(value)
      }
    }

    function formatSigned(value, localeTag) {
      if (value > 0) return '+' + formatNumber(value, localeTag)
      if (value < 0) return '−' + formatNumber(-value, localeTag)
      return formatNumber(0, localeTag)
    }

    function formatDateTime(value, localeTag) {
      const date = new Date(value)
      if (Number.isNaN(date.getTime())) return value
      try {
        return new Intl.DateTimeFormat(localeTag || undefined, {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }).format(date)
      } catch (error) {
        return date.toLocaleString()
      }
    }

    function isHttpUrl(value) {
      if (typeof value !== 'string') return false
      try {
        const parsed = new URL(value)
        return parsed.protocol === 'http:' || parsed.protocol === 'https:'
      } catch (error) {
        return false
      }
    }

    function apiUrl(relativePath) {
      const relative = relativePath.replace(/^\/+/, '')
      if (typeof document === 'undefined') return '/' + relative
      const resolved = new URL(relative, document.baseURI)
      return resolved.pathname + resolved.search
    }

    function SourceItem(props) {
      const source = props.source
      const t = props.t
      if (!isHttpUrl(source.url)) {
        return h('span', { className: 'dfg-source' }, source.label)
      }
      return h('a', {
        className: 'dfg-source dfg-source-link',
        href: source.url,
        target: '_blank',
        rel: 'noopener noreferrer',
        title: t('openSourceTitle'),
      }, source.label, h(ExternalGlyph))
    }

    function PlanCard(props) {
      const plan = props.plan
      const t = props.t
      const localeTag = props.localeTag
      const currencyLabel = props.currencyLabel
      const planNumber = String(props.index + 1).padStart(2, '0')
      const diffClass = value => value > 0 ? ' dfg-diff-positive' : ''
      const totalReadiness = typeof plan.totalReadiness === 'number' ? plan.totalReadiness : plan.items.reduce((sum, item) => sum + (Number.isFinite(item.readiness) ? item.readiness : 0), 0)
      const totalDifference = typeof plan.totalDifference === 'number' ? plan.totalDifference : totalReadiness - plan.total
      const stepsHead = h('div', { className: 'dfg-steps-head', 'aria-hidden': 'true' },
        h('span', null),
        h('span', null, t('itemColumn')),
        h('span', null, t('readinessValue')),
        h('span', null, t('priceValue')),
        h('span', { title: t('differenceNote') }, t('differenceValue')))
      const steps = plan.items.map((item, index) => {
        const readiness = Number.isFinite(item.readiness) ? item.readiness : 0
        const difference = Number.isFinite(item.difference) ? item.difference : readiness - item.price
        const readinessText = formatNumber(readiness, localeTag)
        const priceText = formatNumber(item.price, localeTag)
        const differenceText = formatSigned(difference, localeTag)
        const priceValue = h('span', { className: 'dfg-step-value' },
          priceText,
          currencyLabel ? h('span', { className: 'dfg-unit' }, currencyLabel) : null)
        const readinessCell = h('span', {
          className: 'dfg-step-readiness',
          'aria-label': t('readinessValue') + ' ' + readinessText,
        },
        h('span', { className: 'dfg-step-label', 'aria-hidden': 'true' }, t('readinessValue')),
        h('span', { className: 'dfg-step-value' }, readinessText))
        const priceCell = h('span', {
          className: 'dfg-step-price',
          'aria-label': t('priceValue') + ' ' + priceText + (currencyLabel ? ' ' + currencyLabel : ''),
        },
        h('span', { className: 'dfg-step-label', 'aria-hidden': 'true' }, t('priceValue')),
        priceValue)
        const differenceCell = h('span', {
          className: 'dfg-step-difference' + diffClass(difference),
          title: t('differenceNote'),
          'aria-label': t('differenceValue') + ' ' + differenceText,
        },
        h('span', { className: 'dfg-step-label', 'aria-hidden': 'true' }, t('differenceValue')),
        h('span', { className: 'dfg-step-value' }, differenceText))
        return h('li', { className: 'dfg-step', key: String(index) + ':' + item.name },
          h('span', { className: 'dfg-step-marker', 'aria-hidden': 'true' }, String(index + 1).padStart(2, '0')),
          h('span', { className: 'dfg-step-name' }, item.name),
          readinessCell,
          priceCell,
          differenceCell)
      })
      const totalReadinessValue = h('div', { className: 'dfg-total-value' },
        h('span', { className: 'dfg-total-number' }, formatNumber(totalReadiness, localeTag)))
      const totalPriceValue = h('div', { className: 'dfg-total-value' },
        h('span', { className: 'dfg-total-number' }, formatNumber(plan.total, localeTag)),
        currencyLabel ? h('span', { className: 'dfg-unit dfg-total-unit' }, currencyLabel) : null)
      const totalDifferenceValue = h('div', { className: 'dfg-total-value' },
        h('span', { className: 'dfg-total-number' + diffClass(totalDifference) }, formatSigned(totalDifference, localeTag)))
      const totals = h('div', { className: 'dfg-totals' },
        h('div', { className: 'dfg-total' },
          h('span', { className: 'dfg-total-label' }, t('totalReadiness')), totalReadinessValue),
        h('div', { className: 'dfg-total' },
          h('span', { className: 'dfg-total-label' }, t('totalCost')), totalPriceValue),
        h('div', { className: 'dfg-total', title: t('differenceNote') },
          h('span', { className: 'dfg-total-label' }, t('totalDifference')), totalDifferenceValue))
      const heading = h('div', { className: 'dfg-plan-heading' },
        h('span', { className: 'dfg-plan-kicker' }, t('planLabel') + ' ' + planNumber + ' · ' + t('targetLabel')),
        h('h2', { className: 'dfg-plan-target', id: props.headingId }, plan.target))
      const header = h('header', { className: 'dfg-plan-head' }, heading, totals)
      const sectionHead = h('div', { className: 'dfg-section-head' },
        h('h3', { className: 'dfg-section-title' }, t('purchaseOrder')),
        h('span', { className: 'dfg-diff-note' }, t('differenceNote')))
      const body = h('div', { className: 'dfg-plan-body' },
        sectionHead, stepsHead, h('ol', { className: 'dfg-steps' }, steps))
      const sources = h('div', { className: 'dfg-meta-block dfg-meta-sources' },
        h('span', { className: 'dfg-meta-label' }, t('priceSource')),
        h('div', { className: 'dfg-sources' }, plan.priceSources.map((source, index) => h(SourceItem, {
          key: String(index) + ':' + source.label,
          source, t,
        }))))
      const updated = h('div', { className: 'dfg-meta-block dfg-meta-updated' },
        h('span', { className: 'dfg-meta-label' }, t('updatedAt')),
        h('time', { className: 'dfg-time', dateTime: plan.updatedAt, title: plan.updatedAt }, formatDateTime(plan.updatedAt, localeTag)))
      const footer = h('footer', { className: 'dfg-plan-meta' }, sources, updated)
      return h('article', { className: 'dfg-plan', 'aria-labelledby': props.headingId }, header, body, footer)
    }

    function EmptyState(props) {
      const t = props.t
      const mode = props.mode
      return h('div', { className: 'dfg-empty' },
        h('div', { className: 'dfg-empty-icon' }, h(ClipboardGlyph, { size: 34 })),
        h('h2', { className: 'dfg-empty-title' }, mode ? mode.name + ' · ' + t('noPlansTitle') : t('noModesTitle')),
        h('p', { className: 'dfg-empty-body' }, t('noPlansBody')),
        h('p', { className: 'dfg-empty-hint' }, h(ClockGlyph, { size: 14 }), h('span', null, t('noPlansHint'))))
    }

    function GuideView(props) {
      const locale = props.locale
      const snapshot = useLocaleSnapshot(locale)
      const localeTag = snapshot && snapshot.active ? snapshot.active : undefined
      const t = locale.bind(NS)
      const [guide, setGuide] = React.useState(GUIDE)
      const modes = guide.modes || []
      const [requestedModeId, setRequestedModeId] = React.useState(null)
      const [updating, setUpdating] = React.useState(false)
      const [notice, setNotice] = React.useState(null)
      const liveRef = React.useRef(true)
      const activeMode = modes.find(mode => mode.id === requestedModeId) || modes[0] || null
      const activeIndex = activeMode ? modes.indexOf(activeMode) : -1
      const idBase = React.useId()
      const panelId = idBase + '-panel'
      const tabRefs = React.useRef({})
      const latestUpdatedAt = modes
        .reduce((plans, mode) => plans.concat(mode.plans), [])
        .reduce((latest, plan) => {
          if (typeof plan.updatedAt !== 'string') return latest
          if (!latest || Date.parse(plan.updatedAt) > Date.parse(latest)) return plan.updatedAt
          return latest
        }, null)

      React.useEffect(() => {
        liveRef.current = true
        const controller = new AbortController()
        fetch(apiUrl(GUIDE_API), { cache: 'no-store', credentials: 'same-origin', signal: controller.signal })
          .then(response => response.ok ? response.json() : null)
          .then(body => {
            if (liveRef.current && body && body.ok && Array.isArray(body.guide?.modes) && body.guide.modes.length > 0) setGuide(body.guide)
          })
          .catch(() => {})
        return () => {
          liveRef.current = false
          controller.abort()
        }
      }, [])

      async function onUpdate() {
        if (updating) return
        setUpdating(true)
        setNotice(null)
        try {
          const response = await fetch(apiUrl(GUIDE_API), {
            method: 'POST',
            cache: 'no-store',
            credentials: 'same-origin',
            headers: { 'x-dsh-loadout-guide-action': 'refresh' },
          })
          let body = null
          try {
            body = await response.json()
          } catch (error) {
            body = null
          }
          if (!response.ok || !body || !body.ok) {
            const error = new Error(body && typeof body.error === 'string' ? body.error : t('updateFailed'))
            error.fromHost = true
            throw error
          }
          if (!Array.isArray(body.guide?.modes) || body.guide.modes.length === 0) {
            const error = new Error(t('updateFailed'))
            error.fromHost = true
            throw error
          }
          if (!liveRef.current) return
          setGuide(body.guide)
          setNotice({ kind: 'success', text: t('updateDone') })
        } catch (error) {
          if (!liveRef.current) return
          setNotice({ kind: 'error', text: error && error.fromHost ? error.message : t('updateNetworkError') })
        } finally {
          if (liveRef.current) setUpdating(false)
        }
      }

      function onTabKeyDown(event, index) {
        let nextIndex = -1
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % modes.length
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + modes.length) % modes.length
        else if (event.key === 'Home') nextIndex = 0
        else if (event.key === 'End') nextIndex = modes.length - 1
        if (nextIndex < 0) return
        event.preventDefault()
        const nextMode = modes[nextIndex]
        setRequestedModeId(nextMode.id)
        const nextButton = tabRefs.current[nextMode.id]
        if (nextButton && typeof nextButton.focus === 'function') nextButton.focus()
      }

      const tabs = modes.length > 0 ? h('div', { className: 'dfg-tabs-wrap' },
        h('div', { className: 'dfg-tabs', role: 'tablist', 'aria-label': t('modesLabel') },
          modes.map((mode, index) => h('button', {
            key: mode.id,
            ref: node => { tabRefs.current[mode.id] = node },
            type: 'button',
            role: 'tab',
            id: idBase + '-tab-' + index,
            className: 'dfg-tab',
            'aria-selected': activeMode && activeMode.id === mode.id ? 'true' : 'false',
            'aria-controls': panelId,
            'aria-label': mode.name + ' · ' + t('planCount') + ' ' + mode.plans.length,
            tabIndex: activeMode && activeMode.id === mode.id ? 0 : -1,
            onClick: () => setRequestedModeId(mode.id),
            onKeyDown: event => onTabKeyDown(event, index),
          },
          h('span', null, mode.name),
          h('span', { className: 'dfg-tab-count', 'aria-hidden': 'true' }, String(mode.plans.length)))))) : null

      const content = activeMode && activeMode.plans.length > 0
        ? h('div', { className: 'dfg-plans' }, activeMode.plans.map((plan, index) => h(PlanCard, {
          key: activeMode.id + ':' + plan.id,
          plan,
          index,
          t,
          localeTag,
          headingId: idBase + '-plan-' + index,
          currencyLabel: guide.currencyLabel,
        })))
        : h(EmptyState, { t, mode: activeMode })

      return h('div', { className: 'dfg-page' },
        h('div', { className: 'dfg-shell' },
          h('header', { className: 'dfg-hero' },
            h('div', { className: 'dfg-eyebrow' },
              h('span', { className: 'dfg-eyebrow-icon' }, h(ClipboardGlyph, { size: 16 })),
              h('span', null, t('eyebrow'))),
            h('div', { className: 'dfg-hero-row' },
              h('div', { className: 'dfg-hero-copy' },
                h('h1', { className: 'dfg-title' }, t('pageTitle')),
                h('p', { className: 'dfg-subtitle' }, t('pageSubtitle'))),
              h('div', { className: 'dfg-hero-status' },
                h('div', { className: 'dfg-manual-badge', title: t('noPlansHint') },
                  h(ClockGlyph, { size: 15 }),
                  h('span', null, t('manualBadge'))),
                h('div', { className: 'dfg-hero-actions' },
                  latestUpdatedAt
                    ? h('div', { className: 'dfg-page-updated', 'data-updated-at': latestUpdatedAt },
                      h(ClockGlyph, { size: 15 }),
                      h('span', { className: 'dfg-page-updated-label' }, t('updatedAt')),
                      h('time', { className: 'dfg-page-updated-time', dateTime: latestUpdatedAt, title: latestUpdatedAt }, formatDateTime(latestUpdatedAt, localeTag)))
                    : null,
                  h('button', {
                    className: 'dfg-update-button',
                    type: 'button',
                    disabled: updating,
                    'aria-busy': updating ? 'true' : 'false',
                    title: t('updateHint'),
                    onClick: onUpdate,
                  },
                  h(RefreshGlyph),
                  h('span', null, updating ? t('updating') : t('updateNow')))),
                notice
                  ? h('div', { className: 'dfg-update-notice' + (notice.kind === 'error' ? ' dfg-update-notice-error' : ''), role: notice.kind === 'error' ? 'alert' : 'status' }, notice.text)
                  : null))),
          tabs,
          h('section', {
            className: 'dfg-mode-panel',
            role: 'tabpanel',
            id: panelId,
            'aria-labelledby': activeMode ? idBase + '-tab-' + activeIndex : undefined,
            tabIndex: activeMode ? 0 : undefined,
          }, content)))
    }

    function installStyles() {
      if (typeof document === 'undefined' || !document.head) return () => {}
      const style = document.createElement('style')
      style.setAttribute('data-dfg-style', PACKAGE_NAME)
      style.textContent = CSS
      document.head.appendChild(style)
      return () => {
        if (style.parentNode) style.parentNode.removeChild(style)
      }
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const locale = ctx.locale
        const t = locale.bind(NS)

        function GuidePanel() {
          return h(GuideView, { locale })
        }

        function GuideIcon(props) {
          return h(ClipboardGlyph, { size: props.size || 16 })
        }

        ctx.effect(() => locale.register(NS, LOCALE_TEXT), 'loadout guide: locale dictionary')
        ctx.effect(installStyles, 'loadout guide: scoped page styles')

        ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 30,
          label: () => t('entryLabel'),
        }, GuideIcon)), 'loadout guide: sidebar entry')

        ctx.effect(() => ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
        }, GuidePanel)), 'loadout guide: main page')

        // Leave a foreign panel untouched. Only a selection still owned by this
        // plugin is returned to the Conversation when the plugin unloads.
        ctx.effect(() => () => {
          const layout = ctx.get('layout')
          if (!layout || typeof layout.selectPanel !== 'function' || !layout.panelInfo) return
          try {
            const active = layout.panelInfo.getSnapshot().activePanelId
            if (active === PANEL_ID) layout.selectPanel(null)
          } catch (error) {
            // The layout or this panel may already be tearing down.
          }
        }, 'loadout guide: leave owned panel on disposal')
      },
    }
  },
});
