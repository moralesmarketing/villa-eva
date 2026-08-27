#!/bin/bash
set -e
cd "$(dirname "$0")/../public/images"

download() {
  name="$1"
  id="$2"
  url="https://images.unsplash.com/photo-${id}?w=2400&q=80&fm=jpg&fit=crop&auto=format"
  echo "Downloading $name..."
  curl -sL "$url" -o "${name}.jpg"
}

download hero-pool-courtyard 1767662416955-71ec9b18f434
download bougainvillea-wall 1751098680119-470addb75974
download artisan-mosaic-hands 1783321340851-7286216b984a
download courtyard-arches-orange-tree 1762899272051-03b43d97e814
download courtyard-tilework-pool 1778752780886-b7a612163778
download room-suite-seating 1770941633927-b7a15557e0e1
download room-balcony-bed 1644955052489-10bda5c94b19
download room-family-apartment 1781249144202-b6714fb65af7
download pool-trees-dappled 1652878856832-887df545cb0c
download pool-simple-outdoor 1576354405968-5b3a551829c8
download blue-grotto-capri 1703145218901-da6b90049444
download capri-cliffs-sea-stacks 1783350230467-0543a22cc64a
download family-terrace-dining-sunset 1784146280779-5433bac3f311
download italian-coast-golden-hour 1499678329028-101435549a4e
download garden-path-trees 1751965682966-8a7b09e73a7f
download bougainvillea-detail-pink 1568453548588-441dd48bc2ca

echo "Done."
ls -la
