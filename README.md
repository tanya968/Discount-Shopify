# Volume Discount

This branch implements a **volume discount** logic based on the quantity of products in the cart.

---

## Overview

In this version, discounts are applied dynamically **based on the quantity of each product in the cart** 

- Discount percentage increases as the quantity of a product in the cart increases.
- No hardcoded product or customer IDs are required.

---

## Steps Implemented

### 1. Volume Discount Logic

- The cart input now includes a `quantity` field for each line item.
- Discounts are calculated based on quantity thresholds.

Example logic:

```ts
input.cart.lines.forEach((line) => {
  let discountPercentage = 0;

  if (line.quantity >= 10) {
    discountPercentage = 20;
  } else if (line.quantity >= 5) {
    discountPercentage = 10;
  } else {
    discountPercentage = 5;
  }

  operations.push({
    productDiscountsAdd: {
      candidates: [
        {
          message: `${discountPercentage}% volume discount applied`,
          applyDiscount: {
            value: { percentage: discountPercentage },
          },
          productId: line.merchandise.id,
        },
      ],
    },
  });
});


Each product in the cart is checked individually.

Based on its quantity, the appropriate discount percentage is applied.

Supports multiple products and varying quantities in the same cart.