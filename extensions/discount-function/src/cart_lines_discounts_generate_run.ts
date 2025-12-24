import {
  DiscountClass,
  OrderDiscountSelectionStrategy,
  ProductDiscountSelectionStrategy,
  CartInput,
  CartLinesDiscountsGenerateRunResult,
} from '../generated/api';


export function cartLinesDiscountsGenerateRun(
  input: CartInput,
): CartLinesDiscountsGenerateRunResult {
  if (!input.cart.lines.length) {
    return { operations: [] };
  }

  const customer = input.cart.buyerIdentity?.customer;
  const customerId = customer?.id;
  const eligibleMetafield = customer?.metafield;
  const isEligibleCustomer =
    eligibleMetafield && eligibleMetafield.value === 'true';

  if (!customerId || !isEligibleCustomer) {
    return { operations: [] };
  }
  const hasOrderDiscountClass = input.discount.discountClasses.includes(
    DiscountClass.Order,
  );
  const hasProductDiscountClass = input.discount.discountClasses.includes(
    DiscountClass.Product,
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
            message: '10% OFF ORDER',
            targets: [
              {
                orderSubtotal: {
                  excludedCartLineIds: [],
                },
              },
            ],
            value: {
              percentage: {
                value: 10,
              },
            },
          },
        ],
        selectionStrategy: OrderDiscountSelectionStrategy.First,
      },
    });
  }

  if (hasProductDiscountClass) {
    input.cart.lines.forEach((line) => {
      const mer = line.merchandise;
      const isProductVariant = mer.__typename === 'ProductVariant';
      let isEligibleVariant = false;

      if (isProductVariant) {
        const variantMetafield = mer.metafield;
        isEligibleVariant =
          !!variantMetafield && variantMetafield.value === 'true';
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
                      id: line.id,
                    },
                  },
                ],
                value: {
                  percentage: {
                    value: discountPercentage,
                  },
                },
              },
            ],
            selectionStrategy: ProductDiscountSelectionStrategy.First,
          },
        });
      }

    });
  }
  return {
    operations,
  };
}