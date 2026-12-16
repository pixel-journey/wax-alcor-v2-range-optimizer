# The span is not the multiple

Entry 100, low 50, high 200.

`coverWidth` asks which side is farther as a **multiple**. Both sides are 2. The tie picks high. The fraction is `2/1`.

`additiveSpan` asks how far the edges are from each other in **price units**. `(200 - 50) / 100` is `3/2`.

Those are different numbers. A band that "covers 2x" is not a band that is "1.5 entry wide," and the other way around. The test locks both results for this one triple.

## Comparing fractions

`5/2` against `3/1` is not decided by `5 > 3`. Cross-multiply: `5 * 1` versus `3 * 2`. `5 < 6`, so `5/2` is the smaller multiple. The inputs are `coverWidth(100, 40, 120)` and `coverWidth(100, 50, 300)`.

A band compared with itself is equal. `aWider` is false. Equal is not "wider."

## A price that is not a whole number

`priceInsideBand` takes `priceNum / priceDen`. `3/2` is one and a half.

- Inside `[1, 2]`: true.
- Inside `[2, 4]`: false. One and a half is below 2.

Reading the numerator and ignoring the denominator would call that price 3 and put it inside `[2, 4]`. The test refuses that reading.

This is still not an Alcor range, not a tick, and not a forecast. Whole steps of a spacing are [wax-alcor-v2-tick-cross-velocity](https://github.com/pixel-journey/wax-alcor-v2-tick-cross-velocity). Full-range loss after you leave a band is [wax-lp-impermanent-loss-heat-map](https://github.com/pixel-journey/wax-lp-impermanent-loss-heat-map).
