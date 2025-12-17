/** @type {import('stylelint').Config} */
export default {
  rules: {
    'plugin/use-logical-properties-and-values': [true, { severity: 'warning' }],
    'plugin/use-logical-units': [true, { severity: 'warning' }],
  },
  extends: ['stylelint-config-recess-order'],
  plugins: ['stylelint-plugin-logical-css'],
  overrides: [
    {
      files: ['**/*.scss'],
      customSyntax: 'postcss-scss',
    },
  ],
};
