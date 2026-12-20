/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['dist/**', 'dist-demo/**', 'node_modules/**'],
  rules: {
    // Bundlers resolve plain string imports; url() adds nothing here.
    'import-notation': 'string',
    // Mostly false positives for state selectors (:hover, :active, :focus-visible).
    'no-descending-specificity': null,
  },
  overrides: [
    {
      // Reset and base styles keep prefixes that Safari and older Firefox still need.
      files: ['src/reset.css', 'src/base.css'],
      rules: {
        'property-no-vendor-prefix': null,
        'value-no-vendor-prefix': null,
      },
    },
  ],
}
