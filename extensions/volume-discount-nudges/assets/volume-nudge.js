// These tiers MUST match your discount function logic
const VOLUME_TIERS = [
  { minQuantity: 1, percentage: 5 },
  { minQuantity: 5, percentage: 10 },
  { minQuantity: 10, percentage: 20 },
];

function getNextTierNudge(quantity) {
  const sorted = [...VOLUME_TIERS].sort((a, b) => a.minQuantity - b.minQuantity);
  const nextTier = sorted.find((tier) => quantity < tier.minQuantity);
  if (!nextTier) return null;

  const remaining = nextTier.minQuantity - quantity;
  return { remaining, percentage: nextTier.percentage };
}

function renderVolumeNudges(root) {
  const rootEl = root || document;
  const lineEls = rootEl.querySelectorAll('[data-volume-nudge-line]');

  lineEls.forEach((el) => {
    const qtyAttr = el.getAttribute('data-quantity');
    const qty = parseInt(qtyAttr, 10);
    if (Number.isNaN(qty)) return;

    const nudge = getNextTierNudge(qty);
    if (!nudge) {
      el.textContent = '';
      return;
    }

    const { remaining, percentage } = nudge;
    const itemWord = remaining === 1 ? 'more item' : 'more items';
    el.textContent = `Add ${remaining} ${itemWord} to get ${percentage}% off`;
  });
}

document.addEventListener('DOMContentLoaded', () => renderVolumeNudges(document));
document.addEventListener('shopify:section:load', (event) => {
  renderVolumeNudges(event.target);
});
