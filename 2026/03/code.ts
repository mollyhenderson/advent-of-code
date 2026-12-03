import { getLines, getCharacters } from '../../utils/helpers.ts'

export const answer2 = (input: string) => {
  return 'This function is not yet implemented!'
}

export const answer1 = (input: string) => {
  const matrix = getLines(input).map((line) => getCharacters(line))

  // Algo:
  // iterate through every node (except the rightmost column & bottom row)
  // for each node, iterate through all the ones to its right
  //   on a match: check if there's also a node beneath at the same distance, and at the bottom-right corner
  let treeCount = 0
  const iterLength = matrix.length - 1
  for (let x = 0; x < iterLength; x++) {
    for (let y = 0; y < iterLength; y++) {
      const node = matrix[y][x]
      if (node !== '#') continue

      // This node is a tree!
      // Now check for trees to its right
      for (let rightIndex = x + 1; rightIndex < matrix.length; rightIndex++) {
        if (matrix[y][rightIndex] !== '#') continue
        // This node is also a tree!
        // Now check if the square is satisfied
        const squareSize = rightIndex - x
        if (
          matrix[y + squareSize]?.[x] === '#' &&
          matrix[y + squareSize]?.[rightIndex] === '#'
        ) {
          treeCount++
        }
      }
    }
  }

  return treeCount
}
