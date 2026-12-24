module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    env: {
      production: {
        // Incluye en la app solo los componentes de Paper que se usan.
        plugins: ['react-native-paper/babel'],
      },
    },
  };
};
