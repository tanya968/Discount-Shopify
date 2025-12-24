# Discount Extension - Metafields Version

This branch implements dynamic discount logic using **Shopify metafields** instead of static product and customer IDs.

---

## Overview

In the previous version (`main` branch), discounts were applied using **hardcoded IDs** for products and customers.  
In this version, we use **Shopify metafields** to determine eligibility for discounts dynamically.  

- Customer eligibility is stored as a boolean metafield.
- Product eligibility is stored as a boolean metafield on each variant.

---

## Steps Implemented

### 1. Added Metafields

**For Customers:**

- Created a boolean metafield `eligible_for_discount` under namespace `custom`.
- Example GraphQL query to fetch the metafield:

```graphql
buyerIdentity {
  customer {
    id
    email
    metafield(namespace: "custom", key: "eligible_for_discount") {
      value
    }
  }
}


Product Variant metafield: eligible_for_discount under namespace custom.
Example GraphQL query:
merchandise {
  __typename
  ... on ProductVariant {
    id
    metafield(namespace: "custom", key: "eligible_for_discount") {
      value
    }
    product {
      id
      title
    }
  }
}

In the discount function, we fetch these metafields and apply the logic.