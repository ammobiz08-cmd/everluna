import { useState, useEffect, useCallback } from 'react'
import {
  shopifyFetch,
  GET_PRODUCT_BY_HANDLE,
  createCheckoutUrl,
} from '../lib/shopify'

// ─── Static fallback (used when env vars are missing or API fails) ─────────────
const STATIC_FALLBACK = {
  title: 'Everluna Magnesium Glycinate',
  description:
    '300mg chelated magnesium glycinate — the most bioavailable form — formulated for women navigating the second act.',
  featuredImage: {
    url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
    altText: 'Everluna Magnesium Glycinate',
  },
  // Structured so components can read .oneTime and .subscribe prices
  pricing: {
    oneTimeAmount: '39.00',
    oneTimeCurrency: 'USD',
    compareAtAmount: '49.00',
    subscribeAmount: '31.00',
  },
  variantId: null, // will trigger fallback checkout URL
  checkoutUrl: 'https://shop.everluna.co/products/everluna-magnesium-glycinate',
}

function parseProduct(raw) {
  if (!raw) return null

  const variants = raw.variants.edges.map((e) => e.node)
  const firstVariant = variants[0]

  // Try to find a "subscribe" variant by title keyword; otherwise use 20% off
  const subscribeVariant = variants.find((v) =>
    /subscribe|subscription|monthly/i.test(v.title)
  )

  const oneTimeAmount = firstVariant?.price?.amount ?? '39.00'
  const oneTimeCurrency = firstVariant?.price?.currencyCode ?? 'USD'
  const compareAtAmount =
    firstVariant?.compareAtPrice?.amount ?? '49.00'
  const subscribeAmount = subscribeVariant
    ? subscribeVariant.price.amount
    : (parseFloat(oneTimeAmount) * 0.8).toFixed(2)

  return {
    title: raw.title,
    description: raw.description,
    descriptionHtml: raw.descriptionHtml,
    featuredImage: raw.featuredImage,
    images: raw.images.edges.map((e) => e.node),
    variants,
    variantId: firstVariant?.id ?? null,
    subscribeVariantId: subscribeVariant?.id ?? firstVariant?.id ?? null,
    pricing: {
      oneTimeAmount,
      oneTimeCurrency,
      compareAtAmount,
      subscribeAmount,
    },
  }
}

// ─── Hook ──────────────────────────────────────────────────────────────────────
export function useShopifyProduct(handle = 'everluna-magnesium-glycinate-1') {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    shopifyFetch({ query: GET_PRODUCT_BY_HANDLE, variables: { handle } })
      .then((json) => {
        if (cancelled) return
        const parsed = parseProduct(json?.data?.product)
        setProduct(parsed ?? STATIC_FALLBACK)
      })
      .catch((err) => {
        if (cancelled) return
        console.error('[useShopifyProduct]', err)
        setError(err)
        setProduct(STATIC_FALLBACK)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [handle])

  // Checkout builder — call with isSubscribe boolean
  const buildCheckoutUrl = useCallback(
    async (isSubscribe = true) => {
      const variantId = isSubscribe
        ? product?.subscribeVariantId
        : product?.variantId
      if (!variantId) {
        return 'https://shop.everluna.co/products/everluna-magnesium-glycinate'
      }
      return createCheckoutUrl(variantId, 1)
    },
    [product]
  )

  return {
    // If no real product fetched yet, show static data immediately
    product: product ?? STATIC_FALLBACK,
    loading,
    error,
    buildCheckoutUrl,
  }
}
