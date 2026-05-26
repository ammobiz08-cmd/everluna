// ─── Shopify Storefront API Client ────────────────────────────────────────────
const DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN   // e.g. shop.everluna.co
const TOKEN  = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN

const ENDPOINT = `https://${DOMAIN}/api/2024-01/graphql.json`

export async function shopifyFetch({ query, variables = {} }) {
  if (!DOMAIN || !TOKEN) {
    console.warn('[Shopify] Missing env vars — using static fallback data.')
    return null
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    })
    if (!res.ok) throw new Error(`Shopify API ${res.status}`)
    return res.json()
  } catch (err) {
    console.error('[Shopify] Fetch error:', err)
    return null
  }
}

// ─── Product Query ─────────────────────────────────────────────────────────────
export const GET_PRODUCT_BY_HANDLE = /* graphql */ `
  query GetProduct($handle: String!) {
    product(handle: $handle) {
      id
      title
      description
      descriptionHtml
      featuredImage { url altText }
      images(first: 5) {
        edges { node { url altText } }
      }
      variants(first: 20) {
        edges {
          node {
            id
            title
            availableForSale
            price { amount currencyCode }
            compareAtPrice { amount currencyCode }
            selectedOptions { name value }
          }
        }
      }
    }
  }
`

// ─── Checkout Mutation ─────────────────────────────────────────────────────────
const CHECKOUT_CREATE = /* graphql */ `
  mutation CheckoutCreate($input: CheckoutCreateInput!) {
    checkoutCreate(input: $input) {
      checkout {
        id
        webUrl
      }
      checkoutUserErrors {
        code
        field
        message
      }
    }
  }
`

/**
 * Creates a Shopify checkout and returns the hosted checkout URL.
 * Falls back to the product page URL if the API call fails.
 */
export async function createCheckoutUrl(variantId, quantity = 1) {
  const fallback = `https://${DOMAIN}/products/everluna-magnesium-glycinate`

  if (!DOMAIN || !TOKEN) return fallback

  const data = await shopifyFetch({
    query: CHECKOUT_CREATE,
    variables: {
      input: {
        lineItems: [{ variantId, quantity }],
      },
    },
  })

  const url = data?.data?.checkoutCreate?.checkout?.webUrl
  const errors = data?.data?.checkoutCreate?.checkoutUserErrors

  if (errors?.length) {
    console.error('[Shopify] Checkout errors:', errors)
  }

  return url ?? fallback
}

// ─── Helpers ───────────────────────────────────────────────────────────────────
/** Format a price amount from Shopify (e.g. "39.00" → "$39") */
export function formatPrice(amount, currencyCode = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(parseFloat(amount))
}
