const { getLines } = require('../../utils/helpers')

module.exports.answer2 = (input) => {
  return 'This function is not yet implemented!'
}

module.exports.answer1 = (input) => {
  const ids = getLines(input)

  const counts = {}
  ids.forEach((id) => {
    counts[id] = (counts[id] ?? 0) + 1
  })

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])

  return sorted[0][0] * sorted[1][0] * sorted[2][0]
}
