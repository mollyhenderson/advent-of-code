export const getLines = (input: string) => input.split('\n')

export const getCharacters = (input: string) => input.split('')

export const int = (str: string) => parseInt(str, 10)

export const times = <T>(num: number, cb: (i: number) => T[]) =>
  [...Array(num)].map((_, i) => cb(i))

export const parseNumbers = (input: string) => input.match(/(-*\d+)/g).map(int)

export const sum = (input: number[]) =>
  input.reduce((sum, curr) => sum + curr, 0)

export const isEven = (num: number) => num % 2 === 0

export const isOdd = (num: number) => num % 2 !== 0

export class PoppableSet extends Set {
  pop() {
    const item = this.values().next().value
    this.delete(item)
    return item
  }
}

// Basic node. Handles parsing input; can be extended to add additional functionality
export class Node {
  char
  x
  y

  constructor(char, x, y) {
    this.char = char
    this.x = x
    this.y = y
  }

  equals(other) {
    return this.x === other.x && this.y === other.y && this.char === other.char
  }

  toString() {
    return this.char
  }
}

// Basic map. Handles parsing input; can be extended to add additional functionality.
export class Map {
  matrix

  constructor(input, nodeClass = Node) {
    if (!input) return
    this.matrix = getLines(input).map((l, i) =>
      getCharacters(l).map((c, j) => new nodeClass(c, j, i)),
    )
  }

  nodes() {
    return this.matrix.flat()
  }

  height() {
    return this.matrix.length
  }

  width(at = 0) {
    return this.matrix[at].length
  }

  at(x, y) {
    if (!this.isInBounds(x, y)) return undefined
    return this.matrix[y][x]
  }

  placeAt(x, y, node) {
    this.matrix[y][x] = node
  }

  isInBounds(x, y) {
    return y >= 0 && y < this.height() && x >= 0 && x < this.width(y)
  }

  neighbors(x, y) {
    const neighbors = []
    if (this.isInBounds(x - 1, y)) neighbors.push(this.at(x - 1, y))
    if (this.isInBounds(x + 1, y)) neighbors.push(this.at(x + 1, y))
    if (this.isInBounds(x, y - 1)) neighbors.push(this.at(x, y - 1))
    if (this.isInBounds(x, y + 1)) neighbors.push(this.at(x, y + 1))
    return neighbors
  }

  directionFrom(a, b) {
    if (a.x === b.x && a.y > b.y) {
      return 'UP'
    }
    if (a.x === b.x && a.y < b.y) {
      return 'DOWN'
    }
    if (a.x > b.x && a.y === b.y) {
      return 'LEFT'
    }
    if (a.x < b.x && a.y === b.y) {
      return 'RIGHT'
    }
  }

  toString() {
    return this.matrix.map((row) => row.join('')).join('\n')
  }
}

let id = 0
export class CountNode {
  id
  character

  count = 0
  value = 1

  constructor(c) {
    this.id = id++
    this.character = c
  }

  get val() {
    return this.character
  }

  toString() {
    return this.count
  }
}

export class SafeMatrix {
  matrix
  fallback

  constructor(input, fallback) {
    this.matrix = getLines(input).map((line) => {
      const chars = getCharacters(line)
      return chars.map((c) => new CountNode(c))
    })
    this.fallback = fallback
  }

  rawLine(y) {
    return y >= 0 && y < this.height() ? this.matrix[y].map((x) => x.val) : []
  }

  get(x, y) {
    if (
      y < 0 ||
      y >= this.matrix.length ||
      x < 0 ||
      x >= this.matrix[y].length
    ) {
      return this.fallback
    }
    return this.matrix[y][x].val
  }

  checkAround(x, y, predicate) {
    for (let i = y - 1; i <= y + 1; i++) {
      for (let j = x - 1; j <= x + 1; j++) {
        if (predicate(this.get(j, i))) {
          return true
        }
      }
    }
    return false
  }

  findPositionAround(x, y, predicate) {
    for (let i = y - 1; i <= y + 1; i++) {
      for (let j = x - 1; j <= x + 1; j++) {
        if (predicate(this.get(j, i))) {
          return { x: j, y: i }
        }
      }
    }
    return false
  }

  increment(x, y) {
    const node = this.matrix[y][x]
    node.count++
  }

  multiplyValue(x, y, val) {
    const node = this.matrix[y][x]
    node.value *= val
  }

  height() {
    return this.matrix.length
  }

  width(y) {
    return y >= 0 && y < this.height() ? this.matrix[y].length : 0
  }
}

export class GrowingMap {
  #map
  #fillChar

  #minX = 0
  #minY = 0
  #maxY = 0
  #maxX = 0

  constructor(fillChar = 0) {
    this.#fillChar = fillChar
    this.#map = {
      0: { 0: this.#fillChar },
    }
  }

  get(x, y) {
    return this.#map[y][x]
  }

  set(x, y, value) {
    this.resizeToFit(x, y)
    this.#map[y][x] = value
  }

  // this is wildly inefficient ¯\_(ツ)_/¯
  resizeToFit(x, y) {
    while (y < this.#minY) {
      this.#minY--
      this.#map[this.#minY] = {}
      for (let i = this.#minX; i < this.#maxX; i++) {
        this.#map[this.#minY][i] = this.#fillChar
      }
    }
    while (y > this.#maxY) {
      this.#maxY++
      this.#map[this.#maxY] = {}
      for (let i = this.#minX; i < this.#maxX; i++) {
        this.#map[this.#maxY][i] = this.#fillChar
      }
    }

    while (x < this.#minX) {
      this.#minX--
      Object.values(this.#map).forEach(
        (row) => (row[this.#minX] = this.#fillChar),
      )
    }
    while (x > this.#maxX) {
      this.#maxX++
      Object.values(this.#map).forEach(
        (row) => (row[this.#maxX] = this.#fillChar),
      )
    }
  }

  toString() {
    let str = ''
    for (let i = this.#maxY; i >= this.#minY; i--) {
      for (let j = this.#minX; j <= this.#maxX; j++) {
        str += this.get(j, i)
      }
      str += '\n'
    }
    return str
  }
}
