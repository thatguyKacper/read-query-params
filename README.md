## Parsing URL Query Parameters

Query parameters are parsed and listed using the `URLSearchParams` interface, specifically via the `forEach` method.

### Automatic Decoding

During iteration, encoded characters in the URL are automatically converted back to their original text values.

### Duplicate Keys

The `forEach` loop processes every key-value pair found. If a URL contains multiple parameters with the same key name, each instance is handled as a separate entry.