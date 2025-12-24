Proactive Nudge – Theme App Extension

This branch contains a Theme App Extension that displays a proactive nudge message on the storefront to encourage customers to add more items to their cart (for example: “Add 3 more items to get 10% off”).

The extension is configurable from the Shopify Theme Editor and does not require any manual theme code changes.

Overview

The implementation includes:

A Theme App Extension

Custom CSS and JavaScript files for styling and behavior

A Liquid block to render the proactive nudge

Easy enable/disable through the Theme Editor

The goal is to increase cart value by guiding customers with a clear, real-time nudge.

Implementation Details
1. Theme App Extension

Created using Shopify CLI

Allows merchants to manage the feature directly from the Theme Editor

Safe for all themes (no direct theme file edits)

2. Assets (CSS & JavaScript)

The following assets are added inside the extension:

CSS file

Styles the proactive nudge (layout, spacing, colors)

JavaScript file

Handles dynamic logic such as:

Reading cart quantity

Showing or hiding the nudge

Updating the message dynamically

3. Block (Liquid File)

A Liquid file is created inside the blocks directory

Responsibilities:

Loads the CSS and JS assets

Defines the HTML structure of the proactive nudge

Exposes block settings to the Theme Editor (if required)

4. Adding the Block to the Store Theme

Steps to enable the extension:

Go to Online Store → Themes

Click Customize

Navigate to the desired page (Product / Cart / Collection)

Click Add block

Select the app block from the Theme App Extension

Save the theme

Once added, the proactive nudge is visible on the storefront.

Result

Proactive nudge is displayed on the storefront

Encourages customers to add more items to the cart

Fully controlled via the Theme Editor

No hardcoded values or theme modifications required

Notes

This extension works independently of discount logic

Can be easily extended to connect with volume discounts or Shopify Functions in future