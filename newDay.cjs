const fs = require('fs')
const path = require('path')
const { program, Option } = require('commander')
const { Languages } = require('./utils/scriptUtils.cjs')

const tsContents = `import { getLines } from '../../utils/helpers.ts'

export const answer2 = (input: string) => {
  return 'This function is not yet implemented!'
}

export const answer1 = (input: string) => {
  return 'This function is not yet implemented!'
}
`

const jsContents = `const { getLines } = require('../../utils/helpers.ts')

module.exports.answer2 = (input) => {
  return 'This function is not yet implemented!'
}

module.exports.answer1 = (input) => {
  return 'This function is not yet implemented!'
}
`

const pyContents = `import utils.helpers as helpers

def answer2(filename):
  return 'This function is not yet implemented!'

def answer1(filename):
  return 'This function is not yet implemented!'
`

program
  .argument('<year>', 'YYYY')
  .argument('<day>', 'DD')
  .addOption(
    new Option('-l, --language <language>', 'Which language to generate.')
      .choices(Object.values(Languages))
      .default(Languages.TYPESCRIPT),
  )
  .action((year, day, { language }) => {
    const directory = path.join(process.cwd(), year, day)

    try {
      fs.mkdirSync(directory)
    } catch (err) {
      console.log(err)
      console.error(
        "Directory already exists! If you're sure you want to continue, please delete the directory first.",
        { directory },
      )
      return
    }

    if (language === Languages.PYTHON) {
      const codeFile = path.join(directory, 'code.py')
      fs.writeFileSync(codeFile, pyContents)
    } else if (language === Languages.JAVASCRIPT) {
      const codeFile = path.join(directory, 'code.js')
      fs.writeFileSync(codeFile, jsContents)
    } else {
      const codeFile = path.join(directory, 'code.ts')
      fs.writeFileSync(codeFile, tsContents)
    }

    const testInputFile = path.join(directory, 'test_input.txt')
    const inputFile = path.join(directory, 'input.txt')

    fs.writeFileSync(testInputFile, '')
    fs.writeFileSync(inputFile, '')
  })
  .parse()
