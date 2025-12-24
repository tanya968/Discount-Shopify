// node_modules/@shopify/shopify_function/run.ts
function run_default(userfunction) {
  try {
    ShopifyFunction;
  } catch (e) {
    throw new Error(
      "ShopifyFunction is not defined. Please rebuild your function using the latest version of Shopify CLI."
    );
  }
  const input_obj = ShopifyFunction.readInput();
  const output_obj = userfunction(input_obj);
  ShopifyFunction.writeOutput(output_obj);
}

// extensions/discount-function/src/cart_lines_discounts_generate_run.ts
function cartLinesDiscountsGenerateRun(input) {
  if (!input.cart.lines.length) {
    return { operations: [] };
  }
  const customer = input.cart.buyerIdentity?.customer;
  const customerId = customer?.id;
  const eligibleMetafield = customer?.metafield;
  const isEligibleCustomer = eligibleMetafield && eligibleMetafield.value === "true";
  if (!customerId || !isEligibleCustomer) {
    return { operations: [] };
  }
  const hasOrderDiscountClass = input.discount.discountClasses.includes(
    "ORDER" /* Order */
  );
  const hasProductDiscountClass = input.discount.discountClasses.includes(
    "PRODUCT" /* Product */
  );
  if (!hasOrderDiscountClass && !hasProductDiscountClass) {
    return { operations: [] };
  }
  const maxCartLine = input.cart.lines.reduce((maxLine, line) => {
    if (line.cost.subtotalAmount.amount > maxLine.cost.subtotalAmount.amount) {
      return line;
    }
    return maxLine;
  }, input.cart.lines[0]);
  const operations = [];
  if (hasOrderDiscountClass) {
    operations.push({
      orderDiscountsAdd: {
        candidates: [
          {
            message: "10% OFF ORDER",
            targets: [
              {
                orderSubtotal: {
                  excludedCartLineIds: []
                }
              }
            ],
            value: {
              percentage: {
                value: 10
              }
            }
          }
        ],
        selectionStrategy: "FIRST" /* First */
      }
    });
  }
  if (hasProductDiscountClass) {
    input.cart.lines.forEach((line) => {
      const mer = line.merchandise;
      const isProductVariant = mer.__typename === "ProductVariant";
      let isEligibleVariant = false;
      if (isProductVariant) {
        const variantMetafield = mer.metafield;
        isEligibleVariant = !!variantMetafield && variantMetafield.value === "true";
      }
      if (isEligibleVariant) {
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
                message: `${discountPercentage}% OFF PRODUCT`,
                targets: [
                  {
                    cartLine: {
                      id: line.id
                    }
                  }
                ],
                value: {
                  percentage: {
                    value: discountPercentage
                  }
                }
              }
            ],
            selectionStrategy: "FIRST" /* First */
          }
        });
      }
    });
  }
  return {
    operations
  };
}

// <stdin>
function cartLinesDiscountsGenerateRun2() {
  return run_default(cartLinesDiscountsGenerateRun);
}
export {
  cartLinesDiscountsGenerateRun2 as cartLinesDiscountsGenerateRun
};
