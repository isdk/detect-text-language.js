[**@isdk/detect-text-language**](../README.md)

***

[@isdk/detect-text-language](../globals.md) / detectTextLangEx

# Function: detectTextLangEx()

> **detectTextLangEx**(`text`, `options?`): \{ `country?`: `string`; `iso3166?`: `string`; `iso6391`: `string`; `name?`: `string`; `scores?`: \{\[`langCode`: `string`\]: `number`; \}; \} \| `undefined`

Defined in: [detect-text-lang-eld.ts:68](https://github.com/isdk/detect-text-language.js/blob/b8442351fc9be266e24bdc08382f4a630fb9e0fb/src/detect-text-lang-eld.ts#L68)

Detects the language of the provided text and returns the language code along with additional information.

## Parameters

### text

`string`

The string of text to be detected.

### options?

[`IDetectLanguageOptions`](../interfaces/IDetectLanguageOptions.md)

## Returns

\{ `country?`: `string`; `iso3166?`: `string`; `iso6391`: `string`; `name?`: `string`; `scores?`: \{\[`langCode`: `string`\]: `number`; \}; \} \| `undefined`

An object containing the ISO 639-1 code of the language, and optionally, the ISO 3166 country code, country name, and language name.
         Returns undefined if the language cannot be reliably detected.
