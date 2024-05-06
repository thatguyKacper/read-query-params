function getQueryParameters(inputUrl) {
  const result = []

  const url = new URL(inputUrl)

  url.searchParams.forEach((value, key) => {
    result.push({ key, value })
  })

  return result
}

getQueryParameters('https://example.com/api/users?user=johndoe%3F')
