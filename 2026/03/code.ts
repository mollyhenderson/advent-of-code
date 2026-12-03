import { getLines, getCharacters } from '../../utils/helpers.ts'

const checkSquare = (
  topLeft: [number, number],
  topRight: [number, number],
  matrix: string[][],
) => {
  const [x1, y1] = topLeft
  const [x2, y2] = topRight

  const amountRight = x2 - x1
  const amountDown = y2 - y1

  const bottomLeft = [x1 - amountDown, y1 + amountRight]
  const bottomRight = [x2 - amountDown, y2 + amountRight]
  return (
    matrix[bottomLeft[1]]?.[bottomLeft[0]] === '#' &&
    matrix[bottomRight[1]]?.[bottomRight[0]] === '#'
  )
}

export const answer2 = (input: string) => {
  const matrix = getLines(input).map((line) => getCharacters(line))

  let treeCount = 0
  const iterLength = matrix.length - 1
  for (let x = 0; x < iterLength; x++) {
    for (let y = 0; y < iterLength; y++) {
      const node = matrix[y][x]
      if (node !== '#') continue

      // This node is a tree! 
      //
      // Now iterate through all possible "top-right" nodes (there must be some
      // earlier stop condition than this. I know that iterating all the way to
      // the corner is unnecessary. But hey, this works!)
      for (let x2 = x + 1; x2 < matrix.length; x2++) {
        for (let y2 = y; y2 < matrix.length; y2++) {
          if (matrix[y2][x2] !== '#') continue
          // This node is also a tree!
          // Now check if the square is satisfied
          treeCount += Number(checkSquare([x, y], [x2, y2], matrix))
        }
      }
    }
  }

  return treeCount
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
        treeCount += Number(checkSquare([x, y], [rightIndex, y], matrix))
      }
    }
  }

  return treeCount
}
