(function (root) {
  function chooseTranslation(data, original) {
    if (data?.responseStatus !== 200 || data.quotaFinished) return '';
    const valid = value => typeof value === 'string' && /[а-яё]/i.test(value);
    const primary = data.responseData?.translatedText;
    if (valid(primary)) return primary.trim();
    const normalize = value => String(value || '').trim().toLocaleLowerCase().replace(/^[\s.,!?"'“”‘’]+|[\s.,!?"'“”‘’]+$/g, '');
    const matches = data.matches || [];
    const exact = matches.find(match => String(match.segment || '').trim().toLocaleLowerCase() === original.trim().toLocaleLowerCase() && valid(match.translation)) || matches.find(match => normalize(match.segment) === normalize(original) && valid(match.translation));
    return exact ? exact.translation.trim() : '';
  }
  root.SlovoTranslation = { chooseTranslation };
  if (typeof module !== 'undefined') module.exports = root.SlovoTranslation;
})(globalThis);
