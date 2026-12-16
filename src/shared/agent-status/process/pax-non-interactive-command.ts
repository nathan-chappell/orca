import { optionName } from './print-mode-headless-command'

const VALUE_FLAGS = new Set([
  '-a',
  '--agent',
  '-m',
  '--model',
  '-x',
  '--plugin',
  '--session-id',
  '--database',
  '--request-limit'
])
const OPTIONAL_VALUE_FLAGS = new Set([
  '--resume',
  '--resume-claude',
  '--resume-codex',
  '--worktree',
  '-w'
])
const NON_TUI_FLAGS = new Set([
  '--prompt',
  '--login',
  '--update',
  '--web',
  '--version',
  '--help',
  '-h'
])

// Positional prompts and subcommands (including acp) never open the TUI.
export function isPaxNonInteractiveCommand(tokens: readonly string[]): boolean {
  for (let i = 1; i < tokens.length; i++) {
    const token = tokens[i]
    if (!token.startsWith('-') || token.startsWith('-p') || NON_TUI_FLAGS.has(optionName(token))) {
      return true
    }
    if (
      VALUE_FLAGS.has(token) ||
      (OPTIONAL_VALUE_FLAGS.has(token) && tokens[i + 1] && !tokens[i + 1].startsWith('-'))
    ) {
      i++
    }
  }
  return false
}
