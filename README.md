# Bitcoin Closing Price on 7 December

![make.fun](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)
![Rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Wanxt27/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2-entry/rank.svg)
![Reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Wanxt27/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2-entry/reward.svg)

One exact Bitcoin price call for the Binance BTC/USDT daily close on 7 December 2026, plus one sentence of concrete reasoning naming the levels behind the number.

## The call

> Bitcoin closes 7 December at $42,317 as the breakdown below the $45,433 open and the rejection at $46,172 keep sellers pressing price toward the $40,703 low.

Grounded in prices fetched 6 December ~03:40 WIB: BTC ~$43,200 (CoinGecko $43,302; Coinbase spot $43,198.93; Kraken last $43,143.80). Kraken 24h: open $45,432.70, high $46,172.30, low $40,702.60 — price broke down below the open and sits ~5% off it, momentum down. The call sits in the low-$42k area, between the current price and the $40,703 low, following the breakdown rather than fighting it.

## How it works

`main.ts` (TypeScript, Node 22, no dependencies, no network) writes the entry text to `/output/entry.txt`, honoring an `OUTPUT_DIR` environment override for local runs. It removes only `entry.txt` before writing, verifies the written bytes by reading them back, and exits non-zero on any failure. Repeated runs produce byte-identical output.

## Run

```sh
node --experimental-strip-types main.ts
```
