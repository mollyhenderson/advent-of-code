const { getLines, int } = require('../../utils/helpers.ts')

const mixAndPrune = (secretNumber, other) => {
  secretNumber = (secretNumber ^ other) >>> 0
  secretNumber = secretNumber % 16777216
  return secretNumber
}

const getNext = (num) => {
  const op1 = num * 64
  num = mixAndPrune(num, op1)

  const op2 = Math.floor(num / 32)
  num = mixAndPrune(num, op2)

  const op3 = num * 2048
  num = mixAndPrune(num, op3)

  return num
}

const parseInput = (input) => {
  return getLines(input).map(int)
}

module.exports.answer2 = (input) => {
  return 'This function is not yet implemented!'
}

module.exports.answer1 = (input) => {
  const initialNumbers = parseInput(input)

  let sum = 0
  for (const num of initialNumbers) {
    let secretNumber = num
    for (let i = 0; i < 2000; i++) {
      secretNumber = getNext(secretNumber)
    }
    // console.log(secretNumber)
    sum += secretNumber
  }
  return sum
}
