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
  const eligibleCustomerIds = [
    "gid://shopify/Customer/8874116055296",
    "gid://shopify/Customer/9999999999999"
  ];
  const ELIGIBLE_PRODUCT_IDs = [
    "gid://shopify/Product/9301196833024",
    "gid://shopify/Product/9301196669184"
  ];
  if (!customerId || !eligibleCustomerIds.includes(customerId)) {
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
    const mer = maxCartLine.merchandise;
    const isProductVariant = mer.__typename === "ProductVariant";
    const productId = isProductVariant && mer.product ? mer.product.id : null;
    const isEligibleProduct = !!productId && ELIGIBLE_PRODUCT_IDs.includes(productId);
    if (isEligibleProduct) {
      operations.push({
        productDiscountsAdd: {
          candidates: [
            {
              message: "20% OFF PRODUCT",
              targets: [
                {
                  cartLine: {
                    id: maxCartLine.id
                  }
                }
              ],
              value: {
                percentage: {
                  value: 20
                }
              }
            }
          ],
          selectionStrategy: "FIRST" /* First */
        }
      });
    }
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
