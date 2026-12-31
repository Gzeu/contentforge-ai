module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {
      flexbox: 'osgrid',
      grid: 'auto-place-cols',
      overrideBrowserslist: ['> 1%', 'last 2 versions', 'not dead'],
    },
  },
};
