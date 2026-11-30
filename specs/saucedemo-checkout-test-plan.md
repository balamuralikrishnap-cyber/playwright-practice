# Sauce Demo Checkout Workflow Test Plan

## Application Overview

Manual test plan for the Sauce Demo checkout workflow using a fresh browser state and credentials standard_user / secret_sauce. Scope is exclusively login prerequisite, cart preparation, checkout information, overview, pricing, and order completion. All scenarios are atomic and independently executable from a blank state. Common setup: open https://www.saucedemo.com, sign in with standard_user / secret_sauce, and begin with an empty cart.

## Test Scenarios

### 1. Checkout Workflow

**Seed:** `seed.spec.ts`

#### 1.1. Successful checkout with a single product

**File:** `specs/manual-successful-single-item-checkout.md`

**Steps:**
  1. Log in as standard_user with password secret_sauce; from the Products page add Sauce Labs Backpack ($29.99) to the cart; open Cart, 1 item; click Checkout; enter First Name 'Alex', Last Name 'Tester', and Zip/Postal Code '12345'; click Continue; verify overview; click Finish.
    - expect: Cart badge changes from empty to 1 after adding the backpack.
    - expect: Your Cart shows one line for Sauce Labs Backpack, quantity 1, and price $29.99; Checkout is visible.
    - expect: Valid customer information advances to Checkout: Overview.
    - expect: Overview shows the backpack, quantity 1, price $29.99, SauceCard #31337, Free Pony Express Delivery!, Item total: $29.99, Tax: $2.40, and Total: $32.39.
    - expect: Finish advances to checkout-complete.html with Checkout: Complete!, Pony Express image, 'Thank you for your order!', dispatch message, Back Home, Generate PDF order, and an empty cart.

#### 1.2. Checkout with multiple products

**File:** `specs/manual-multiple-products-checkout.md`

**Steps:**
  1. From a fresh logged-in Products page, add Sauce Labs Backpack ($29.99) and Sauce Labs Bike Light ($9.99); open the cart and verify both lines; click Checkout and enter Alex / Tester / 12345; click Continue.
    - expect: Each product button changes from Add to cart to Remove and the cart badge reads 2.
    - expect: Your Cart contains separate quantity-1 rows for Backpack ($29.99) and Bike Light ($9.99), with both product names and descriptions visible.
    - expect: No quantity is merged or omitted; both rows remain present in Checkout: Overview.
    - expect: Overview item total is $39.98, tax is $3.20, and total is $43.18.

#### 1.3. Remove a product before checkout

**File:** `specs/manual-remove-before-checkout.md`

**Steps:**
  1. From a fresh logged-in Products page, add Sauce Labs Backpack and Sauce Labs Bike Light; open the cart; on the Sauce Labs Bike Light row click Remove; verify the cart; click Checkout and enter valid details; click Continue.
    - expect: Immediately after removal, Bike Light is absent from the cart, Backpack remains with quantity 1 and $29.99, and the header cart badge reads 1.
    - expect: Checkout Overview contains only Sauce Labs Backpack and does not contain Bike Light.
    - expect: Overview totals recalculate to Item total: $29.99, Tax: $2.40, Total: $32.39.

#### 1.4. Reject checkout when first name is missing

**File:** `specs/manual-missing-first-name.md`

**Steps:**
  1. Prepare one cart item from a fresh logged-in state, open Checkout, leave First Name blank, enter Last Name 'Tester' and Zip/Postal Code '12345', then click Continue.
    - expect: Page remains at checkout-step-one.html with heading Checkout: Your Information.
    - expect: An alert reads exactly 'Error: First Name is required' and includes a Dismiss error control.
    - expect: Entered Last Name and postal-code values remain in their fields; checkout does not advance to overview.

#### 1.5. Reject checkout when last name is missing

**File:** `specs/manual-missing-last-name.md`

**Steps:**
  1. Prepare one cart item from a fresh logged-in state, open Checkout, enter First Name 'Alex', leave Last Name blank, enter Zip/Postal Code '12345', then click Continue.
    - expect: Page remains at checkout-step-one.html with heading Checkout: Your Information.
    - expect: An alert reads exactly 'Error: Last Name is required'.
    - expect: First Name and postal code remain entered; checkout does not advance to overview.

#### 1.6. Reject checkout when postal code is missing

**File:** `specs/manual-missing-postal-code.md`

**Steps:**
  1. Prepare one cart item from a fresh logged-in state, open Checkout, enter First Name 'Alex' and Last Name 'Tester', leave Zip/Postal Code blank, then click Continue.
    - expect: Page remains at checkout-step-one.html with heading Checkout: Your Information.
    - expect: An alert reads exactly 'Error: Postal Code is required'.
    - expect: First and last names remain entered; checkout does not advance to overview.

#### 1.7. Validate checkout overview contents

**File:** `specs/manual-overview-validation.md`

**Steps:**
  1. Freshly add Backpack and Bike Light, enter Checkout, provide Alex / Tester / 12345, and click Continue; inspect all overview sections and controls without clicking Finish.
    - expect: URL is checkout-step-two.html and page heading is Checkout: Overview.
    - expect: Cart badge shows 2; rows show QTY 1, Backpack at $29.99, and Bike Light at $9.99 with their names and descriptions.
    - expect: Payment Information displays SauceCard #31337.
    - expect: Shipping Information displays Free Pony Express Delivery!.
    - expect: Price Total displays Item total: $39.98, Tax: $3.20, and Total: $43.18.
    - expect: Cancel and Finish controls are both visible; no editable customer-information fields appear.

#### 1.8. Validate product prices through overview

**File:** `specs/manual-product-price-validation.md`

**Steps:**
  1. From a fresh logged-in Products page, record Sauce Labs Backpack as $29.99 and Sauce Labs Bike Light as $9.99; add both; verify cart prices; enter valid customer details and continue to overview; compare every displayed amount.
    - expect: Product cards, cart rows, and overview rows show Backpack $29.99 and Bike Light $9.99 with no price change.
    - expect: Overview quantity is 1 for each product; Item total $39.98 equals $29.99 + $9.99.
    - expect: Tax is $3.20; Total $43.18 equals item total plus tax.
    - expect: No currency symbol is omitted and prices are displayed to two decimal places.

#### 1.9. Complete checkout and validate order confirmation

**File:** `specs/manual-order-completion.md`

**Steps:**
  1. Prepare a fresh cart with Sauce Labs Backpack, enter Alex / Tester / 12345, click Continue, verify the overview, and click Finish.
    - expect: Navigation lands on checkout-complete.html and page heading reads Checkout: Complete!.
    - expect: A Pony Express image is visible.
    - expect: Confirmation heading reads 'Thank you for your order!'.
    - expect: Dispatch text reads 'Your order has been dispatched, and will arrive just as fast as the pony can get there!'.
    - expect: Header cart is empty with no numeric badge; Back Home and Generate PDF order buttons are visible.
    - expect: No product, total, Cancel, or Finish control remains on the completion page.
