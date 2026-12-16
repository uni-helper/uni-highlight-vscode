import { commentSufReg, platformOperatorReg } from '../constants'

export function parsePlatform(platform: string, commentPre: string): string[] {
  if (commentPre !== '//') {
    const PlatformResult = [
      ...platform.matchAll(commentSufReg),
    ][0]
    if (!PlatformResult)
      return []
    const [_self, _platform, _commentSuf] = PlatformResult
    platform = _platform.trim()
  }

  return platform
    .split(platformOperatorReg)
    .map(item => item.trim())
    .filter(Boolean)
}
