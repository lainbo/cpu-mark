import { spawnSync } from 'node:child_process'
import process from 'node:process'

const args = process.argv.slice(2)
const hasGlobalCf = spawnSync('cf', ['--version'], { stdio: 'ignore' }).status === 0
const [command, commandArgs] = hasGlobalCf
  ? ['cf', args]
  : ['npx', ['--yes', 'cf@latest', ...args]]

const result = spawnSync(command, commandArgs, { stdio: 'inherit' })
if (result.error) {
  throw result.error
}
process.exit(result.status ?? 1)
