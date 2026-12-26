function twitchLogin(input) {
  const match = input.trim().match(/^(?:(?:https?:\/\/)?(?:(?:www|m)\.)?twitch\.tv\/|@)?([a-z0-9_]{1,25})\/?(?:[?#].*)?$/i)
  if (!match) return null
  const login = match[1].toLowerCase()
  if (['directory','videos','settings','downloads','subscriptions','search','login','signup'].includes(login)) return null
  return login
}
if (typeof module !== 'undefined') module.exports = twitchLogin
