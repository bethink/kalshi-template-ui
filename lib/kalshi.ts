// Kalshi API utility functions

// Load category tags from environment variable
// Expected format: JSON object like {"Politics":"Trump,House","Sports":"NBA,NFL"}
const DEFAULT_CATEGORY_TAGS: Record<string, string> = {
  
}

const getCategoryTags = (): Record<string, string> => {
  try {
    const envTags = process.env.NEXT_PUBLIC_KALSHI_CATEGORY_TAGS
    if (envTags) {
      const parsed = JSON.parse(envTags)
      if (typeof parsed === 'object' && parsed !== null) {
        return parsed as Record<string, string>
      }
    }
  } catch (error) {
    console.warn('[Kalshi] Failed to parse NEXT_PUBLIC_KALSHI_CATEGORY_TAGS, using defaults:', error)
  }
  return DEFAULT_CATEGORY_TAGS
}

const CATEGORY_TAGS = getCategoryTags()
const KALSHI_BASE_URL = "https://api.elections.kalshi.com/trade-api/v2"

interface Series {
  ticker: string
  frequency: string
  title: string
  category: string
  tags: string[]
  settlement_sources: Array<{ name: string; url: string }>
  contract_url: string
  contract_terms_url: string
  fee_type: string
  fee_multiplier: number
  additional_prohibitions: string[]
  product_metadata: Record<string, any>
  volume: number
  volume_fp: string
}

interface Market {
  can_close_early: boolean
  close_time: string
  created_time: string
  early_close_condition: string
  event_ticker: string
  expected_expiration_time: string
  expiration_time: string
  expiration_value: string
  last_price: number
  last_price_dollars: string
  latest_expiration_time: string
  liquidity: number
  liquidity_dollars: string
  market_type: string
  no_ask: number
  no_ask_dollars: string
  no_bid: number
  no_bid_dollars: string
  no_sub_title: string
  notional_value: number
  notional_value_dollars: string
  open_interest: number
  open_interest_fp: string
  open_time: string
  previous_price: number
  previous_price_dollars: string
  previous_yes_ask: number
  previous_yes_ask_dollars: string
  previous_yes_bid: number
  previous_yes_bid_dollars: string
  price_level_structure: string
  price_ranges: Array<{ end: string; start: string; step: string }>
  response_price_units: string
  result: string
  rules_primary: string
  rules_secondary: string
  settlement_timer_seconds: number
  status: string
  subtitle: string
  tick_size: number
  ticker: string
  title: string
  updated_time: string
  volume: number
  volume_24h: number
  volume_24h_fp: string
  volume_fp: string
  yes_ask: number
  yes_ask_dollars: string
  yes_bid: number
  yes_bid_dollars: string
  yes_sub_title: string
}

interface Event {
  available_on_brokers: boolean
  category: string
  collateral_return_type: string
  event_ticker: string
  markets: Market[]
}

export async function fetchKalshiEvents() {
  console.log("[v0] Starting Kalshi events fetch")
  const allEvents: Event[] = []

  // Iterate through each category and tags
  for (const [category, tags] of Object.entries(CATEGORY_TAGS)) {
    console.log("[v0] Fetching series for category:", category, "tags:", tags)
    
    try {
      // Fetch series for this category and tags
      const seriesUrl = `${KALSHI_BASE_URL}/series?category=${encodeURIComponent(
        category
      )}&tags=${encodeURIComponent(tags)}&include_product_metadata=true&include_volume=true`
      
      const seriesResponse = await fetch(seriesUrl)
      
      if (!seriesResponse.ok) {
        console.log("[v0] Series fetch failed:", seriesResponse.status)
        continue
      }

      const seriesData = await seriesResponse.json()
      const series: Series[] = seriesData.series || []
      
      console.log("[v0] Found", series.length, "series for", category)

      // For each series, fetch events
      for (const seriesItem of series) {
        const seriesTicker = seriesItem.ticker
        console.log("[v0] Fetching events for series:", seriesTicker)

        try {
          const eventsUrl = `${KALSHI_BASE_URL}/events?limit=200&series_ticker=${encodeURIComponent(
            seriesTicker
          )}&with_nested_markets=true&with_milestones=true`
          
          const eventsResponse = await fetch(eventsUrl)
          
          if (!eventsResponse.ok) {
            console.log("[v0] Events fetch failed for", seriesTicker, ":", eventsResponse.status)
            continue
          }

          const eventsData = await eventsResponse.json()
          const events: Event[] = eventsData.events || []
          
          console.log("[v0] Found", events.length, "events for series", seriesTicker)
          
          // Add all events to the aggregate array
          allEvents.push(...events)
        } catch (error) {
          console.log("[v0] Error fetching events for series", seriesTicker, ":", error)
        }
      }
    } catch (error) {
      console.log("[v0] Error fetching series for category", category, ":", error)
    }
  }

  console.log("[v0] Total events fetched:", allEvents.length)
  return allEvents
}
