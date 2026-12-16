export const commentPreReg = /(<!--|\/\/|\/\*)(\s*)(#ifdef|#ifndef|#endif)([^\n]*)/g
export const commentSufReg = /([^\n]*)(-->|\*\/)/g
export const platformOperatorReg = /\|\||&&|!/g
