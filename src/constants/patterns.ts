const fileExtensions = [
  '.vue',
  '.nvue',
  '.uvue',
  '.pug',
  '.jsx',
  '.tsx',
  '.js',
  '.ts',
  '.uts',
  '.less',
  '.css',
  '.stylus',
  '.scss',
  '.sass',
  '.json',
]

function createFilePattern(extension: string) {
  return {
    pattern: `**/*${extension}`,
    scheme: 'file',
  }
}

/**
 * 折叠文件黑名单。
 *
 * `.uvue` 和 `.uts` 的折叠由 uni-app x 语言服务提供。
 * 本插件再注册折叠提供器会与语言服务冲突。
 */
export const foldBlacklist = [
  '.uvue',
  '.uts',
]

export const patterns = fileExtensions.map(createFilePattern)
